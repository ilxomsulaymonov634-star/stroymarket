/// <reference path="../_shared/measurement-units.d.ts" />
import { databaseRequest } from "../_shared/database.ts";
import { hasValidPublishableKey, jsonResponse, optionsResponse } from "../_shared/http.ts";
import "../_shared/measurement-units.js";

const {
  calculateLineTotal,
  formatUnitDisplay,
  getMaxQuantity,
  getUnitDefinition,
  isValidProductUnitConfig,
} = globalThis.StroyMarketUnits;

type OrderRequest = {
  order?: {
    customer?: { name?: unknown; phone?: unknown };
    note?: unknown;
    items?: Array<{ productId?: unknown; qty?: unknown; quantity?: unknown; unitKey?: unknown; unit?: unknown }>;
  };
};

type ProductRow = {
  id: string;
  name: string;
  category: string;
  unit: string;
  base_unit: string;
  allowed_units: string[];
  unit_conversions: Record<string, number>;
  stock: number;
  retail: number;
  wholesale: number;
  wholesale_threshold: number;
};

type OrderItem = {
  productId: string;
  name: string;
  unitKey: string;
  unitLabel: string;
  unitPrice: number;
  qty: number;
  lineTotal: number;
  unit: string;
  quantity: number;
  price: number;
  priceMode: "retail" | "wholesale";
};

type SavedOrder = {
  id: string;
  created_at: string;
  customer: { name: string; phone: string };
  note: string;
  items: OrderItem[];
  total: number;
  status: string;
};

function isProductRow(value: unknown): value is ProductRow {
  if (!value || typeof value !== "object") return false;
  const product = value as Record<string, unknown>;
  return typeof product.id === "string" && typeof product.name === "string"
    && typeof product.category === "string" && typeof product.unit === "string"
    && typeof product.base_unit === "string" && product.unit === product.base_unit
    && Array.isArray(product.allowed_units)
    && product.unit_conversions !== null && typeof product.unit_conversions === "object"
    && Number.isFinite(Number(product.stock)) && Number(product.stock) >= 0
    && Number.isFinite(Number(product.retail)) && Number(product.retail) >= 0
    && Number.isFinite(Number(product.wholesale)) && Number(product.wholesale) >= 0
    && Number.isInteger(Number(product.wholesale_threshold)) && Number(product.wholesale_threshold) >= 1
    && isValidProductUnitConfig(product);
}

function cleanText(value: unknown): string {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

async function notifyTelegram(order: SavedOrder, items: OrderItem[]) {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
  if (!token || !chatId) return "Telegram server sozlamalari kiritilmagan.";

  const lines = items.map((item) => {
    const unitSuffix = getUnitDefinition(item.unitKey).suffix;
    return `${item.name}: ${formatUnitDisplay(item.qty, item.unitKey)} × ${Number(item.unitPrice).toLocaleString("uz-UZ")} so‘m / ${unitSuffix} = ${Number(item.lineTotal).toLocaleString("uz-UZ")} so‘m`;
  });
  const text = [
    "🧱 Yangi StroyMarket buyurtmasi",
    `Mijoz: ${order.customer.name}`,
    `Telefon: ${order.customer.phone}`,
    ...lines,
    `Jami: ${Number(order.total).toLocaleString("uz-UZ")} so‘m`,
    order.note ? `Izoh: ${order.note}` : "",
  ].filter(Boolean).join("\n").slice(0, 3900);

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    const result = await response.json();
    if (!response.ok || result.ok !== true) {
      console.error("Telegram notification rejected", response.status);
      return "Telegram xabarni qabul qilmadi; bot token va chat ID ni tekshiring.";
    }
    return "";
  } catch (error) {
    console.error("Telegram notification failed", error);
    return "Telegram xizmatiga ulanib bo‘lmadi.";
  }
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return optionsResponse();
  if (!hasValidPublishableKey(request)) return jsonResponse({ error: "API key yaroqsiz." }, 401);
  if (request.method !== "POST") return jsonResponse({ error: "POST is required." }, 405);

  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return jsonResponse({ error: "Request must contain valid JSON." }, 400);
  }
  if (!requestBody || typeof requestBody !== "object") {
    return jsonResponse({ error: "Request body must be an object." }, 400);
  }
  const body = requestBody as OrderRequest;

  const customerName = cleanText(body.order?.customer?.name);
  const customerPhone = cleanText(body.order?.customer?.phone);
  const note = cleanText(body.order?.note);
  const requestedItems = body.order?.items;
  if (customerName.length < 1 || customerName.length > 90
    || customerPhone.length < 5 || customerPhone.length > 24
    || !/^[+()0-9 -]+$/.test(customerPhone)
    || note.length > 500
    || !Array.isArray(requestedItems) || requestedItems.length < 1 || requestedItems.length > 30) {
    return jsonResponse({ error: "Mijoz ma’lumotlari yoki buyurtma tarkibi noto‘g‘ri." }, 400);
  }

  let productRows: unknown;
  try {
    productRows = await databaseRequest("products", {
      select: "id,name,category,unit,base_unit,allowed_units,unit_conversions,stock,retail,wholesale,wholesale_threshold",
      limit: "1000",
    });
  } catch (error) {
    console.error("submit-order could not read products", error);
    return jsonResponse({ error: "Bulut katalogiga ulanib bo‘lmadi; buyurtma yuborilmadi." }, 502);
  }
  if (!Array.isArray(productRows)) {
    return jsonResponse({ error: "Mahsulotlar jadvali noto‘g‘ri javob berdi." }, 502);
  }
  const validProducts = productRows.filter(isProductRow);
  if (validProducts.length !== productRows.length) {
    return jsonResponse({ error: "Mahsulotlar jadvali noto‘g‘ri javob berdi." }, 502);
  }
  const products = new Map<string, ProductRow>(validProducts.map((product) => [product.id, product] as const));
  const seenIds = new Set<string>();
  const items: OrderItem[] = [];
  let total = 0;

  for (const requested of requestedItems) {
    if (!requested || typeof requested !== "object") {
      return jsonResponse({ error: "Buyurtma tarkibidagi element noto‘g‘ri." }, 400);
    }
    const productId = typeof requested.productId === "string" ? requested.productId : "";
    const quantity = Number(requested.qty ?? requested.quantity);
    const product = products.get(productId);
    if (!product || !Number.isFinite(quantity) || quantity <= 0
      || !Number.isSafeInteger(Math.round(quantity * 1000)) || seenIds.has(productId)) {
      return jsonResponse({ error: "Buyurtmadagi mahsulot yoki miqdor noto‘g‘ri." }, 400);
    }
    const requestedUnit = typeof requested.unitKey === "string"
      ? requested.unitKey
      : typeof requested.unit === "string" ? requested.unit : product.base_unit;
    if (!product.allowed_units.includes(requestedUnit)) {
      return jsonResponse({ error: "Mahsulot uchun o‘lchov birligi noto‘g‘ri." }, 400);
    }
    const availableQuantity = getMaxQuantity(product, requestedUnit);
    if (quantity > availableQuantity) {
      return jsonResponse({ error: `${product.name}: omborda faqat ${availableQuantity} ${requestedUnit} bor.` }, 409);
    }
    seenIds.add(productId);
    const line = calculateLineTotal(product, quantity, requestedUnit);
    total = Math.round((total + line.lineTotal) * 100) / 100;
    items.push({
      productId,
      name: product.name,
      ...line,
      unit: line.unitKey,
      quantity: line.qty,
      price: line.unitPrice,
    });
  }

  if (!Number.isSafeInteger(Math.round(total * 100)) || total < 0) return jsonResponse({ error: "Buyurtma summasi noto‘g‘ri." }, 400);

  const order: SavedOrder = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    customer: { name: customerName, phone: customerPhone },
    note,
    items,
    total,
    status: "Yangi",
  };

  try {
    await databaseRequest("orders", {}, "POST", order, "return=minimal");
    const notificationError = await notifyTelegram(order, items);
    return jsonResponse({
      order,
      notificationSent: !notificationError,
      notificationError,
    });
  } catch (error) {
    console.error("submit-order failed", error);
    return jsonResponse({ error: "Buyurtma bulut bazasiga saqlanmadi. Qayta urinib ko‘ring." }, 502);
  }
});
