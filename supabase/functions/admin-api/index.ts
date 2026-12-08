/// <reference path="../_shared/measurement-units.d.ts" />
import { hasValidPublishableKey, jsonResponse, optionsResponse } from "../_shared/http.ts";
import { databaseRequest } from "../_shared/database.ts";
import "../_shared/measurement-units.js";

const { isValidProductUnitConfig } = globalThis.StroyMarketUnits;

type AdminRequest = {
  action?: string;
  password?: string;
  id?: string;
  status?: string;
  product?: Record<string, unknown>;
};

function isValidProduct(product: Record<string, unknown>): boolean {
  return typeof product.id === "string" && product.id.length > 0 && product.id.length <= 120
    && typeof product.name === "string" && product.name.trim().length > 0 && product.name.length <= 90
    && typeof product.category === "string" && product.category.length > 0
    && typeof product.unit === "string" && product.unit.length > 0 && product.unit.length <= 16
    && typeof product.base_unit === "string" && product.unit === product.base_unit
    && Array.isArray(product.allowed_units)
    && product.unit_conversions !== null && typeof product.unit_conversions === "object"
    && isValidProductUnitConfig(product)
    && Number.isInteger(Number(product.stock)) && Number(product.stock) >= 0
    && Number.isFinite(Number(product.retail)) && Number(product.retail) >= 0
    && Number.isFinite(Number(product.wholesale)) && Number(product.wholesale) >= 0
    && Number.isInteger(Number(product.wholesale_threshold)) && Number(product.wholesale_threshold) >= 1
    && typeof product.image === "string" && product.image.length <= 400_000;
}

function matchesSecret(candidate: string, expected: string): boolean {
  if (candidate.length !== expected.length) return false;
  let mismatch = 0;
  for (let index = 0; index < candidate.length; index += 1) {
    mismatch |= candidate.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return mismatch === 0;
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
  const body = requestBody as AdminRequest;

  const expectedPassword = Deno.env.get("ADMIN_PASSWORD");
  if (!expectedPassword) return jsonResponse({ error: "Admin password is not configured on the server." }, 503);
  if (typeof body.password !== "string" || !matchesSecret(body.password, expectedPassword)) {
    return jsonResponse({ error: "Parol noto‘g‘ri." }, 401);
  }

  if (body.action === "authenticate") return jsonResponse({ ok: true });

  try {
    if (body.action === "list-orders") {
      const orders = await databaseRequest("orders", {
        select: "id,created_at,customer,note,items,total,status",
        order: "created_at.desc",
        limit: "250",
      });
      return jsonResponse({ orders });
    }

    if (body.action === "upsert-product") {
      if (!body.product || !isValidProduct(body.product)) {
        return jsonResponse({ error: "Mahsulot ma’lumotlari noto‘g‘ri." }, 400);
      }
      const products = await databaseRequest(
        "products",
        { on_conflict: "id" },
        "POST",
        body.product,
        "resolution=merge-duplicates,return=representation",
      );
      return jsonResponse({ product: products?.[0] || body.product });
    }

    if (body.action === "delete-product") {
      if (typeof body.id !== "string" || !body.id) return jsonResponse({ error: "Mahsulot ID kerak." }, 400);
      await databaseRequest("products", { id: `eq.${body.id}` }, "DELETE", undefined, "return=minimal");
      return jsonResponse({ ok: true });
    }

    if (body.action === "set-order-status") {
      if (typeof body.id !== "string" || !body.id || !["Yangi", "Bog‘lanildi", "Yakunlandi"].includes(body.status || "")) {
        return jsonResponse({ error: "Buyurtma ID yoki holati noto‘g‘ri." }, 400);
      }
      await databaseRequest("orders", { id: `eq.${body.id}` }, "PATCH", { status: body.status }, "return=minimal");
      return jsonResponse({ ok: true });
    }

    if (body.action === "delete-order") {
      if (typeof body.id !== "string" || !body.id) return jsonResponse({ error: "Buyurtma ID kerak." }, 400);
      await databaseRequest("orders", { id: `eq.${body.id}` }, "DELETE", undefined, "return=minimal");
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ error: "Noma’lum admin amali." }, 400);
  } catch (error) {
    console.error("admin-api failed", error);
    return jsonResponse({ error: error instanceof Error ? error.message : "Server xatosi." }, 502);
  }
});
