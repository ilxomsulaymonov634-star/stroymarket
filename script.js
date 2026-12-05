const CATEGORIES = [
  { id: "g‘isht", label: "G‘isht" },
  { id: "shifer", label: "Shifer" },
  { id: "yog‘och", label: "Yog‘och / Stropila" },
  { id: "sement", label: "Sement" },
  { id: "armatura", label: "Armatura" },
  { id: "quruq-aralashma", label: "Bo‘yoq / Quruq aralashma" },
];

const INITIAL_PRODUCTS = [
  { id: "brick-solid", name: "Pishiq g‘isht", category: "g‘isht", unit: "dona", stock: 5200, retail: 1200, wholesale: 1050, wholesaleThreshold: 500, description: "Standart o‘lcham · mustahkam va sifatli", image: "https://images.unsplash.com/photo-1629608564457-5d74829a9e14?auto=format&fit=crop&w=900&q=82" },
  { id: "brick-raw", name: "Xom g‘isht", category: "g‘isht", unit: "dona", stock: 1800, retail: 850, wholesale: 750, wholesaleThreshold: 500, description: "Yengil qurilish ishlari uchun", image: "https://images.unsplash.com/photo-1559322575-2f4e66131d55?auto=format&fit=crop&w=900&q=82" },
  { id: "slate-wave", name: "To‘lqinli shifer", category: "shifer", unit: "dona", stock: 145, retail: 72000, wholesale: 68000, wholesaleThreshold: 20, description: "8 to‘lqinli · tom yopish uchun", image: "https://images.unsplash.com/photo-1590384141345-417474f64538?auto=format&fit=crop&w=900&q=82" },
  { id: "slate-flat", name: "Tekis shifer", category: "shifer", unit: "dona", stock: 38, retail: 58000, wholesale: 54000, wholesaleThreshold: 20, description: "Tom va tashqi qoplama uchun", image: "https://images.unsplash.com/photo-1711386953560-49244b9522ff?auto=format&fit=crop&w=900&q=82" },
  { id: "timber-rafter", name: "Qarag‘ay stropila", category: "yog‘och", unit: "metr", stock: 260, retail: 18000, wholesale: 16000, wholesaleThreshold: 100, description: "Quruq yog‘och · tom karkasi uchun", image: "https://images.unsplash.com/photo-1634672652995-ee7525bce595?auto=format&fit=crop&w=900&q=82" },
  { id: "timber-beam", name: "Yog‘och brus", category: "yog‘och", unit: "metr", stock: 95, retail: 22000, wholesale: 19500, wholesaleThreshold: 50, description: "Qurilish va tom ishlari uchun", image: "https://images.unsplash.com/photo-1422246654994-34520d5a0340?auto=format&fit=crop&w=900&q=82" },
  { id: "cement-m400", name: "Portland sement M400", category: "sement", unit: "qop", stock: 320, retail: 72000, wholesale: 68000, wholesaleThreshold: 20, description: "50 kg qop · universal qurilish uchun", image: "https://images.unsplash.com/photo-1730627283177-f43b83c3850c?auto=format&fit=crop&w=900&q=82" },
  { id: "cement-m500", name: "Portland sement M500", category: "sement", unit: "qop", stock: 24, retail: 82000, wholesale: 77000, wholesaleThreshold: 20, description: "50 kg qop · yuqori mustahkamlik", image: "https://images.unsplash.com/photo-1773394089934-3e29f2a3d6a9?auto=format&fit=crop&w=900&q=82" },
  { id: "rebar-12", name: "Armatura 12 mm", category: "armatura", unit: "metr", stock: 740, retail: 14500, wholesale: 13200, wholesaleThreshold: 100, description: "Temir-beton konstruksiyalar uchun", image: "https://images.unsplash.com/photo-1623428454598-1bfe414bac03?auto=format&fit=crop&w=900&q=82" },
  { id: "rebar-10", name: "Armatura 10 mm", category: "armatura", unit: "metr", stock: 580, retail: 11200, wholesale: 10200, wholesaleThreshold: 100, description: "Poydevor va bog‘lovchi konstruksiyalar", image: "https://images.unsplash.com/photo-1761479867761-7a8b11f54449?auto=format&fit=crop&w=900&q=82" },
  { id: "paint-interior", name: "Ichki devor bo‘yog‘i", category: "quruq-aralashma", unit: "chelak", stock: 86, retail: 165000, wholesale: 152000, wholesaleThreshold: 5, description: "Suv asosida · 10 litr", image: "https://images.unsplash.com/photo-1585676737728-432f58d5fdba?auto=format&fit=crop&w=900&q=82" },
  { id: "mix-plaster", name: "Suvoq aralashmasi", category: "quruq-aralashma", unit: "qop", stock: 210, retail: 42000, wholesale: 38500, wholesaleThreshold: 20, description: "Devor tekislash uchun · 25 kg", image: "https://images.unsplash.com/photo-1661168929536-7ed0835df3bf?auto=format&fit=crop&w=900&q=82" },
];

// Local demo only; cloud mode authenticates through the server-side ADMIN_PASSWORD secret.
const ADMIN_PASSWORD = "asaka2026";
const STORE_PHONE = "";
const STORE_TELEGRAM = "";
const DATABASE_KEY = "stroymarket.database.v1";
const DATABASE_VERSION = 2;
const CART_KEY = "stroymarket.cart.v1";
const OBSOLETE_SEED_IMAGE_IDS = ["photo-1599708153386-62bf385f25b4", "photo-1590071089561-208b5a31d7b1", "photo-1635424710928-8df9f9e4dc3c", "photo-1600607687939-ce8a6c25118c", "photo-1570129477492-45c003edd2be", "photo-1613977257363-707ba9348227", "photo-1600585154340-be6161a56a0c", "photo-1504917595217-d4dc5ebe6122", "photo-1523413651479-597eb2da0ad6", "photo-1581092918056-0c4c3acd3789", "photo-1541976590-713941681591", "photo-1531834685032-c34bf0d84c77", "photo-1541888946425-d81bb19240f5", "photo-1562259949-e8e7689d7828", "photo-1504307651254-35680f356dfd"];
const REFRESHED_SEED_IMAGE_IDS = new Set(["timber-rafter", "timber-beam", "cement-m400", "cement-m500", "rebar-12", "rebar-10"]);

function createLocalRepository() {
  function readDatabase() {
    try {
      const saved = localStorage.getItem(DATABASE_KEY);
      if (!saved) {
        const initial = { version: DATABASE_VERSION, products: INITIAL_PRODUCTS, orders: [] };
        localStorage.setItem(DATABASE_KEY, JSON.stringify(initial));
        return initial;
      }
      const parsed = JSON.parse(saved);
      if (!parsed || ![1, DATABASE_VERSION].includes(parsed.version) || !Array.isArray(parsed.products) || !Array.isArray(parsed.orders)) {
        throw new Error("Saqlangan katalog formati noto‘g‘ri.");
      }
      const needsImageRefresh = parsed.version < DATABASE_VERSION;
      let migrated = needsImageRefresh;
      parsed.products = parsed.products.map((product) => {
        const seed = INITIAL_PRODUCTS.find((item) => item.id === product.id || item.name === product.name);
        if (!seed) return product;
        if (product.wholesaleThreshold == null) {
          product.wholesaleThreshold = seed.wholesaleThreshold;
          migrated = true;
        }
        if (needsImageRefresh && REFRESHED_SEED_IMAGE_IDS.has(seed.id)) {
          product.image = seed.image;
          migrated = true;
        } else if (!product.image || OBSOLETE_SEED_IMAGE_IDS.some((imageId) => product.image.includes(imageId))) {
          product.image = seed.image;
          migrated = true;
        }
        return product;
      });
      INITIAL_PRODUCTS.forEach((seed) => {
        if (!parsed.products.some((product) => product.id === seed.id || product.name === seed.name)) {
          parsed.products.push(seed);
          migrated = true;
        }
      });
      parsed.version = DATABASE_VERSION;
      if (migrated) writeDatabase(parsed);
      return parsed;
    } catch (error) {
      throw new Error(`Brauzer xotirasidan ma’lumot o‘qilmadi: ${error.message}`);
    }
  }

  function writeDatabase(database) {
    try {
      localStorage.setItem(DATABASE_KEY, JSON.stringify(database));
    } catch (error) {
      throw new Error(`Ma’lumot brauzerga saqlanmadi. Xotira to‘lgan bo‘lishi mumkin. (${error.message})`);
    }
  }

  return {
    products: {
      list: () => readDatabase().products,
      replace(products) {
        const database = readDatabase();
        database.products = products;
        writeDatabase(database);
      },
      save(product) {
        const database = readDatabase();
        const index = database.products.findIndex((item) => item.id === product.id);
        if (index < 0) database.products.unshift(product);
        else database.products[index] = product;
        writeDatabase(database);
      },
      remove(id) {
        const database = readDatabase();
        database.products = database.products.filter((item) => item.id !== id);
        writeDatabase(database);
      },
    },
    orders: {
      list: () => readDatabase().orders,
      replace(orders) {
        const database = readDatabase();
        database.orders = orders;
        writeDatabase(database);
      },
      create(order) {
        const database = readDatabase();
        database.orders.unshift(order);
        writeDatabase(database);
      },
      setStatus(id, status) {
        const database = readDatabase();
        const order = database.orders.find((item) => item.id === id);
        if (!order) throw new Error("Buyurtma topilmadi.");
        order.status = status;
        writeDatabase(database);
      },
    },
  };
}

const cloudConfig = window.STROYMARKET_CONFIG || {};
const supabaseUrl = String(cloudConfig.supabaseUrl || "").trim().replace(/\/+$/, "");
const supabaseAnonKey = String(cloudConfig.supabaseAnonKey || "").trim();
const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const cloudConfigIncomplete = Boolean(supabaseUrl) !== Boolean(supabaseAnonKey);
const adminFunctionUrl = String(cloudConfig.adminFunctionUrl || `${supabaseUrl}/functions/v1/admin-api`).trim();
const submitOrderFunctionUrl = String(cloudConfig.submitOrderFunctionUrl || `${supabaseUrl}/functions/v1/submit-order`).trim();
let cloudProductsCache = null;
let adminSessionPassword = "";

function getCloudProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    unit: product.unit,
    stock: Number(product.stock),
    retail: Number(product.retail),
    wholesale: Number(product.wholesale),
    wholesaleThreshold: Number(product.wholesale_threshold ?? product.wholesaleThreshold),
    description: product.description || "",
    image: product.image || "",
  };
}

function getCloudOrder(order) {
  return {
    id: order.id,
    createdAt: order.created_at,
    customer: order.customer,
    note: order.note || "",
    items: order.items,
    total: Number(order.total),
    status: order.status,
  };
}

function getCloudProductRow(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    unit: product.unit,
    stock: product.stock,
    retail: product.retail,
    wholesale: product.wholesale,
    wholesale_threshold: product.wholesaleThreshold,
    description: product.description,
    image: product.image,
  };
}

async function supabaseRequest(path, options = {}) {
  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  const body = await response.text();
  if (!response.ok) {
    let message = body;
    try {
      const error = JSON.parse(body);
      message = error.message || error.hint || body;
    } catch (parseError) {
      if (!(parseError instanceof SyntaxError)) throw parseError;
    }
    throw new Error(`Supabase xatosi (${response.status}): ${message || response.statusText}`);
  }
  return body ? JSON.parse(body) : null;
}

async function callEdgeFunction(url, payload) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const body = await response.text();
  let result = {};
  try {
    result = body ? JSON.parse(body) : {};
  } catch {
    throw new Error(`Backend javobi JSON emas (${response.status}).`);
  }
  if (!response.ok) throw new Error(result.error || `Backend so‘rovi bajarilmadi (${response.status}).`);
  return result;
}

async function syncCloudProducts() {
  if (!supabaseConfigured) return;
  try {
    const products = await supabaseRequest("products?select=*&order=name.asc");
    if (!Array.isArray(products)) throw new Error("Supabase mahsulotlar jadvali noto‘g‘ri javob berdi.");
    cloudProductsCache = products.map(getCloudProduct);
    try {
      api.products.replace(cloudProductsCache);
    } catch (error) {
      showToast(`Katalog bulutdan yuklandi, lekin brauzer keshi saqlanmadi: ${error.message}`);
    }
    refreshCatalog();
  } catch (error) {
    showToast(`Supabase katalogi yuklanmadi; brauzerdagi kesh ko‘rsatilmoqda. ${error.message}`);
  }
}

async function syncCloudOrders() {
  if (!supabaseConfigured) return;
  const result = await callEdgeFunction(adminFunctionUrl, { action: "list-orders", password: adminSessionPassword });
  if (!Array.isArray(result.orders)) throw new Error("Bulut buyurtmalari noto‘g‘ri formatda.");
  const orders = result.orders.map(getCloudOrder);
  api.orders.replace(orders);
  renderAdminOrders();
}

async function sendCloudOrder(order) {
  const result = await callEdgeFunction(submitOrderFunctionUrl, { order });
  if (!result.order) throw new Error("Buyurtma serverdan to‘liq javob qaytmadi.");
  return {
    order: getCloudOrder(result.order),
    notificationSent: result.notificationSent === true,
    notificationError: result.notificationError || "",
  };
}

const api = createLocalRepository();
const categoryList = document.querySelector("#category-list");
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const emptyState = document.querySelector("#empty-state");
const cartDialog = document.querySelector("#cart-dialog");
const adminDialog = document.querySelector("#admin-dialog");
const checkoutForm = document.querySelector("#checkout-form");
let toastTimer;
const cart = loadCart();
let activeCategory = "all";
const selectedQuantities = {};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function formatPrice(value) {
  return `${new Intl.NumberFormat("uz-UZ").format(Number(value) || 0)} so‘m`;
}

function getPriceType(product, quantity) {
  return Number(quantity) >= Number(product.wholesaleThreshold || Infinity) ? "wholesale" : "retail";
}

function getUnitPrice(product, quantity) {
  const type = getPriceType(product, quantity);
  return { type, amount: Number(product[type]) };
}

function categoryName(id) {
  return CATEGORIES.find((category) => category.id === id)?.label || id;
}

function getProducts() {
  return cloudProductsCache || api.products.list();
}

function renderCategories() {
  const counts = getProducts().reduce((result, product) => {
    result[product.category] = (result[product.category] || 0) + 1;
    return result;
  }, {});
  const categories = [{ id: "all", label: "Barchasi", count: getProducts().length }, ...CATEGORIES.map((item) => ({ ...item, count: counts[item.id] || 0 }))];
  categoryList.innerHTML = categories.map((item) => `
    <button type="button" class="category-button ${activeCategory === item.id ? "selected" : ""}" data-category="${escapeHTML(item.id)}" aria-pressed="${activeCategory === item.id}">
      ${escapeHTML(item.label)} <span>${String(item.count).padStart(2, "0")}</span>
    </button>`).join("");
}

function renderProducts() {
  let items;
  try {
    const term = searchInput.value.trim().toLocaleLowerCase("uz");
    items = getProducts().filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const text = `${product.name} ${categoryName(product.category)} ${product.description || ""}`.toLocaleLowerCase("uz");
      return matchesCategory && text.includes(term);
    });
  } catch (error) {
    showToast(error.message);
    return;
  }

  productGrid.innerHTML = items.map((product) => {
    const outOfStock = Number(product.stock) <= 0;
    const quantity = Math.min(Number(product.stock) || 1, Math.max(1, Number(selectedQuantities[product.id]) || 1));
    selectedQuantities[product.id] = quantity;
    const priceType = getPriceType(product, quantity);
    const threshold = Number(product.wholesaleThreshold || 20);
    const fallbackClass = product.category === "g‘isht" ? "fallback-brick"
      : product.category === "shifer" ? "fallback-roof"
        : product.category === "yog‘och" ? "fallback-wood"
          : product.category === "sement" ? "fallback-cement"
            : product.category === "armatura" ? "fallback-steel" : "fallback-mix";
    const picture = product.image
      ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="image-fallback ${fallbackClass}" hidden>SM</span>`
      : `<span class="image-fallback ${fallbackClass}">SM</span>`;
    return `
      <article class="product-card">
        <div class="product-photo">${picture}<span class="category-chip">${escapeHTML(categoryName(product.category))}</span></div>
        <div class="product-details">
          <div class="product-heading"><h3>${escapeHTML(product.name)}</h3><span class="availability ${outOfStock ? "out" : ""}"><i></i>${outOfStock ? "Tugagan" : `${new Intl.NumberFormat("uz-UZ").format(product.stock)} ${escapeHTML(product.unit)}`}</span></div>
          <p class="product-description">${escapeHTML(product.description || "")}</p>
          <div class="product-prices"><span class="price-option retail ${priceType === "retail" ? "active" : ""}">Chakana<strong>${formatPrice(product.retail)}<small> / ${escapeHTML(product.unit)}</small></strong></span><span class="price-option wholesale ${priceType === "wholesale" ? "active" : ""}">Optom · ${new Intl.NumberFormat("uz-UZ").format(threshold)}+<strong>${formatPrice(product.wholesale)}<small> / ${escapeHTML(product.unit)}</small></strong></span></div>
          <span class="bulk-badge" ${priceType !== "wholesale" ? "hidden" : ""}>✓ Optom narx qo‘llandi</span>
          <div class="purchase-row"><div class="card-quantity"><button type="button" data-card-delta="-1" data-quantity-for="${escapeHTML(product.id)}" aria-label="Miqdorni kamaytirish">−</button><input type="number" min="1" max="${Math.max(1, product.stock)}" step="1" value="${quantity}" data-product-quantity="${escapeHTML(product.id)}" aria-label="${escapeHTML(product.name)} miqdori"><button type="button" data-card-delta="1" data-quantity-for="${escapeHTML(product.id)}" aria-label="Miqdorni oshirish">+</button></div><button type="button" class="add-to-cart" data-add="${escapeHTML(product.id)}" ${outOfStock ? "disabled" : ""}>${outOfStock ? "Sotuvda yo‘q" : "Qo‘shish"}</button></div>
        </div>
      </article>`;
  }).join("");
  productGrid.hidden = items.length === 0;
  emptyState.hidden = items.length > 0;
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    showToast(`Savat xotirasidan o‘qilmadi: ${error.message}`);
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    showToast(`Savat saqlanmadi: ${error.message}`);
  }
}

function cartEntries() {
  const products = getProducts();
  return Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity: Number(quantity) }))
    .filter((entry) => entry.product && Number.isInteger(entry.quantity) && entry.quantity > 0);
}

function updateCartBadge() {
  const quantity = cartEntries().reduce((total, entry) => total + entry.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => { badge.textContent = quantity; });
  document.querySelector(".cart-title-count").textContent = `(${quantity})`;
}

function renderCart() {
  const entries = cartEntries();
  const isEmpty = entries.length === 0;
  document.querySelector("#cart-empty").hidden = !isEmpty;
  document.querySelector("#cart-content").hidden = isEmpty;
  if (isEmpty) {
    document.querySelector("#cart-lines").innerHTML = "";
    updateCartBadge();
    return;
  }
  document.querySelector("#cart-lines").innerHTML = entries.map(({ product, quantity }) => `
    <article class="cart-line">
      <div class="cart-line-image">${product.image ? `<img src="${escapeHTML(product.image)}" alt="" loading="lazy">` : "SM"}</div>
      <div class="cart-line-main"><b>${escapeHTML(product.name)}</b><small>${getPriceType(product, quantity) === "wholesale" ? "Optom narx" : "Chakana narx"} · ${formatPrice(getUnitPrice(product, quantity).amount)} / ${escapeHTML(product.unit)}</small><button type="button" class="remove-line" data-remove="${escapeHTML(product.id)}">O‘chirish</button></div>
      <div class="quantity-control"><button type="button" data-quantity="${escapeHTML(product.id)}" data-delta="-1" aria-label="Miqdorni kamaytirish">−</button><input type="number" min="1" max="${Math.max(1, product.stock)}" value="${quantity}" data-quantity-input="${escapeHTML(product.id)}" aria-label="${escapeHTML(product.name)} miqdori"><button type="button" data-quantity="${escapeHTML(product.id)}" data-delta="1" aria-label="Miqdorni oshirish">+</button></div>
      <strong class="cart-line-total">${formatPrice(quantity * getUnitPrice(product, quantity).amount)}</strong>
    </article>`).join("");
  const total = entries.reduce((sum, { product, quantity }) => sum + getUnitPrice(product, quantity).amount * quantity, 0);
  document.querySelector("#cart-total").textContent = formatPrice(total);
  updateCartBadge();
}

function addToCart(id, quantity) {
  const product = getProducts().find((item) => item.id === id);
  if (!product || Number(product.stock) <= 0) return;
  const next = (Number(cart[id]) || 0) + Number(quantity);
  if (next > Number(product.stock)) {
    showToast("Ombordagi mavjud miqdordan ortiq tanlab bo‘lmaydi.");
    return;
  }
  cart[id] = next;
  saveCart();
  updateCartBadge();
  showToast(`${product.name} savatga qo‘shildi`);
}

function setQuantity(id, value) {
  const product = getProducts().find((item) => item.id === id);
  if (!product) return;
  const quantity = Math.min(Number(product.stock), Math.max(0, Math.floor(Number(value) || 0)));
  if (quantity === 0) delete cart[id];
  else cart[id] = quantity;
  saveCart();
  renderCart();
}

function updateProductCardQuantity(input, value) {
  const product = getProducts().find((item) => item.id === input.dataset.productQuantity);
  if (!product) return;
  const quantity = Math.min(Number(product.stock) || 1, Math.max(1, Math.floor(Number(value) || 1)));
  input.value = quantity;
  selectedQuantities[product.id] = quantity;
  const card = input.closest(".product-card");
  const priceType = getPriceType(product, quantity);
  card.querySelectorAll(".price-option").forEach((option) => {
    option.classList.toggle("active", option.classList.contains(priceType));
  });
  card.querySelector(".bulk-badge").hidden = priceType !== "wholesale";
}

function resizeImageForStorage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Rasm faylini o‘qib bo‘lmadi."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Rasm faylini ochib bo‘lmadi."));
      image.onload = () => {
        const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
        if (dataUrl.length > 350_000) {
          reject(new Error("Siqilgan rasm localStorage uchun juda katta. Kichikroq rasm tanlang."));
          return;
        }
        resolve(dataUrl);
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function openAdmin() {
  document.querySelector("#admin-login").hidden = false;
  document.querySelector("#admin-workspace").hidden = true;
  document.querySelector("#admin-login-error").textContent = "";
  document.querySelector("#admin-login-form").reset();
  adminDialog.showModal();
  document.querySelector("#admin-login-form").elements.password.focus();
}

function renderAdminProducts() {
  document.querySelector("#admin-products-list").innerHTML = getProducts().map((product) => `
    <article class="admin-product-row">
      <div class="admin-product-thumb">${product.image ? `<img src="${escapeHTML(product.image)}" alt="">` : "SM"}</div>
      <div class="admin-product-info"><b>${escapeHTML(product.name)}</b><small>${escapeHTML(categoryName(product.category))} · ${new Intl.NumberFormat("uz-UZ").format(product.stock)} ${escapeHTML(product.unit)} · ${formatPrice(product.retail)} · optom: ${new Intl.NumberFormat("uz-UZ").format(product.wholesaleThreshold || 20)}+</small></div>
      <button type="button" class="small-action" data-edit="${escapeHTML(product.id)}">Tahrirlash</button>
      <button type="button" class="small-action danger" data-delete="${escapeHTML(product.id)}">O‘chirish</button>
    </article>`).join("") || '<p class="empty-admin">Katalogda hozircha mahsulot yo‘q.</p>';
}

function renderAdminOrders() {
  const orders = api.orders.list();
  document.querySelector("#admin-order-count").textContent = orders.length;
  document.querySelector("#admin-orders-list").innerHTML = orders.map((order) => `
    <article class="admin-order-card">
      <div class="admin-order-top"><div><b>Buyurtma #${escapeHTML(order.id.slice(-6).toUpperCase())}</b><small>${escapeHTML(new Date(order.createdAt).toLocaleString("uz-UZ"))}</small></div><select data-order-status="${escapeHTML(order.id)}" aria-label="Buyurtma holati"><option value="Yangi" ${order.status === "Yangi" ? "selected" : ""}>Yangi</option><option value="Bog‘lanildi" ${order.status === "Bog‘lanildi" ? "selected" : ""}>Bog‘lanildi</option><option value="Yakunlandi" ${order.status === "Yakunlandi" ? "selected" : ""}>Yakunlandi</option></select></div>
      <p><b>${escapeHTML(order.customer.name)}</b> · <a href="tel:${escapeHTML(order.customer.phone)}">${escapeHTML(order.customer.phone)}</a></p>
      <ul>${order.items.map((item) => `<li>${escapeHTML(item.name)} — ${item.quantity} ${escapeHTML(item.unit)} × ${formatPrice(item.price)} (${item.priceMode === "wholesale" ? "optom" : "chakana"})</li>`).join("")}</ul>
      <div class="admin-order-total">Avtomatik narxlar · jami: <b>${formatPrice(order.total)}</b></div>
      ${order.note ? `<p class="order-note">Izoh: ${escapeHTML(order.note)}</p>` : ""}
    </article>`).join("") || '<p class="empty-admin">Hozircha buyurtmalar kelmagan.</p>';
}

function updateProductEditorCategories() {
  document.querySelector("#product-editor").elements.category.innerHTML = CATEGORIES.map((item) => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.label)}</option>`).join("");
}

function resetProductEditor() {
  const form = document.querySelector("#product-editor");
  form.reset();
  form.elements.id.value = "";
  document.querySelector("#product-editor-title").textContent = "Yangi mahsulot";
  document.querySelector("#editor-notice").textContent = "";
  form.hidden = true;
}

function editProduct(product) {
  const form = document.querySelector("#product-editor");
  form.hidden = false;
  form.elements.id.value = product?.id || "";
  form.elements.name.value = product?.name || "";
  form.elements.category.value = product?.category || CATEGORIES[0].id;
  form.elements.unit.value = product?.unit || "dona";
  form.elements.stock.value = product?.stock ?? 0;
  form.elements.retail.value = product?.retail ?? 0;
  form.elements.wholesale.value = product?.wholesale ?? 0;
  form.elements.wholesaleThreshold.value = product?.wholesaleThreshold ?? 20;
  form.elements.description.value = product?.description || "";
  form.elements.image.value = product?.image?.startsWith("data:") ? "" : product?.image || "";
  form.dataset.currentImage = product?.image || "";
  document.querySelector("#product-editor-title").textContent = product ? "Mahsulotni tahrirlash" : "Yangi mahsulot";
  document.querySelector("#editor-notice").textContent = "";
  form.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3300);
}

function refreshCatalog() {
  renderCategories();
  renderProducts();
  renderCart();
  if (!document.querySelector("#admin-workspace").hidden) {
    renderAdminProducts();
    renderAdminOrders();
  }
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});
searchInput.addEventListener("input", renderProducts);
productGrid.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-card-delta]");
  if (quantityButton) {
    const card = quantityButton.closest(".product-card");
    const input = card.querySelector("[data-product-quantity]");
    updateProductCardQuantity(input, Number(input.value) + Number(quantityButton.dataset.cardDelta));
    return;
  }
  const button = event.target.closest("[data-add]");
  if (button) {
    const input = button.closest(".product-card").querySelector("[data-product-quantity]");
    addToCart(button.dataset.add, Number(input.value));
  }
});
productGrid.addEventListener("input", (event) => {
  const input = event.target.closest("[data-product-quantity]");
  if (input) updateProductCardQuantity(input, input.value);
});
productGrid.addEventListener("change", (event) => {
  const input = event.target.closest("[data-product-quantity]");
  if (input) updateProductCardQuantity(input, input.value);
});
document.querySelectorAll(".cart-open").forEach((button) => button.addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
}));
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => document.querySelector(`#${button.dataset.close}`).close()));
document.querySelectorAll("[data-call]").forEach((button) => button.addEventListener("click", () => {
  if (STORE_PHONE) window.location.href = `tel:${STORE_PHONE}`;
  else showToast("Do‘konning telefon raqami script.js ichida sozlanmagan.");
}));
document.querySelectorAll("[data-telegram]").forEach((button) => button.addEventListener("click", () => {
  if (STORE_TELEGRAM) window.open(`https://t.me/${STORE_TELEGRAM.replace(/^@/, "")}`, "_blank", "noopener,noreferrer");
  else showToast("Telegram manzili script.js ichida sozlanmagan.");
}));
document.querySelector("#admin-entry").addEventListener("click", () => {
  if (window.location.hash === "#admin") openAdmin();
});
window.addEventListener("hashchange", () => {
  if (window.location.hash === "#admin" && !adminDialog.open) openAdmin();
});
adminDialog.addEventListener("close", () => {
  if (window.location.hash === "#admin") history.replaceState(null, "", `${location.pathname}${location.search}`);
});

document.querySelector("#cart-lines").addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    delete cart[remove.dataset.remove];
    saveCart();
    renderCart();
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) setQuantity(quantityButton.dataset.quantity, (Number(cart[quantityButton.dataset.quantity]) || 0) + Number(quantityButton.dataset.delta));
});
document.querySelector("#cart-lines").addEventListener("change", (event) => {
  const input = event.target.closest("[data-quantity-input]");
  if (input) setQuantity(input.dataset.quantityInput, input.value);
});
checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const entries = cartEntries();
  const notice = document.querySelector("#checkout-notice");
  const submitButton = checkoutForm.querySelector('button[type="submit"]');
  if (!entries.length) return;
  const unavailable = entries.find(({ product, quantity }) => quantity > Number(product.stock));
  if (unavailable) {
    notice.textContent = `${unavailable.product.name}: omborda faqat ${unavailable.product.stock} ${unavailable.product.unit} bor.`;
    return;
  }
  const items = entries.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    unit: product.unit,
    quantity,
    price: getUnitPrice(product, quantity).amount,
    priceMode: getPriceType(product, quantity),
  }));
  const order = {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    customer: { name: checkoutForm.elements.name.value.trim(), phone: checkoutForm.elements.phone.value.trim() },
    note: checkoutForm.elements.note.value.trim(),
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    status: "Yangi",
  };
  submitButton.disabled = true;
  try {
    let cloudResult = null;
    let cloudError = "";
    if (supabaseConfigured) {
      try {
        cloudResult = await sendCloudOrder(order);
      } catch (error) {
        cloudError = error.message;
      }
    }

    const savedOrder = cloudResult?.order || order;
    let localSaved = false;
    let localError = "";
    try {
      api.orders.create(savedOrder);
      localSaved = true;
    } catch (error) {
      localError = error.message;
    }
    if (!cloudResult && !localSaved) throw new Error([cloudError, localError].filter(Boolean).join(" "));

    Object.keys(cart).forEach((id) => delete cart[id]);
    saveCart();
    checkoutForm.reset();
    renderCart();
    renderAdminOrders();
    if (cloudResult) {
      notice.textContent = cloudResult.notificationSent
        ? "Buyurtma Supabase bulut bazasiga saqlandi va Telegramga yuborildi."
        : `Buyurtma bulutga saqlandi, lekin Telegramga xabar yuborilmadi. ${cloudResult.notificationError || "Telegram funksiyasini tekshiring."}`;
    } else if (cloudError) {
      notice.textContent = `Buyurtma faqat shu brauzerda saqlandi; bulutga yuborilmadi. ${cloudError}`;
    } else if (localError) {
      notice.textContent = `Buyurtma bulutga yuborildi, ammo brauzer keshiga yozilmadi. ${localError}`;
    } else if (STORE_PHONE) {
      const lines = items.map((item) => `${item.name}: ${item.quantity} ${item.unit} — ${formatPrice(item.price * item.quantity)}`);
      const text = [`Buyurtma: ${order.customer.name}`, `Telefon: ${order.customer.phone}`, ...lines, `Jami: ${formatPrice(order.total)}`, order.note].filter(Boolean).join("\n");
      window.open(`https://wa.me/${STORE_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      notice.textContent = "Buyurtma saqlandi. WhatsApp oynasida yuborishni tasdiqlang.";
    } else {
      notice.textContent = "Buyurtma shu brauzerda saqlandi. Do‘konga yuborish uchun STORE_PHONE sozlang yoki serverga ulang.";
    }
    if (localError && cloudResult) notice.textContent += ` Brauzer keshi saqlanmadi: ${localError}`;
    cartDialog.close();
    showToast(notice.textContent);
  } catch (error) {
    notice.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#admin-login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const password = form.elements.password.value;
  const error = document.querySelector("#admin-login-error");
  error.textContent = "";
  try {
    if (supabaseConfigured) {
      await callEdgeFunction(adminFunctionUrl, { action: "authenticate", password });
      adminSessionPassword = password;
    } else if (password !== ADMIN_PASSWORD) {
      throw new Error("Parol noto‘g‘ri.");
    }
  } catch (loginError) {
    error.textContent = loginError.message;
    return;
  }
  document.querySelector("#admin-login").hidden = true;
  document.querySelector("#admin-workspace").hidden = false;
  updateProductEditorCategories();
  renderAdminProducts();
  renderAdminOrders();
  if (supabaseConfigured) {
    try {
      await syncCloudOrders();
    } catch (syncError) {
      showToast(`Bulut buyurtmalari yuklanmadi: ${syncError.message}`);
    }
  }
});
document.querySelector("#admin-logout").addEventListener("click", () => {
  adminSessionPassword = "";
  document.querySelector("#admin-workspace").hidden = true;
  document.querySelector("#admin-login").hidden = false;
  document.querySelector("#admin-login-form").reset();
});
document.querySelectorAll("[data-admin-tab]").forEach((button) => button.addEventListener("click", () => {
  const orders = button.dataset.adminTab === "orders";
  document.querySelectorAll("[data-admin-tab]").forEach((tab) => tab.classList.toggle("selected", tab === button));
  document.querySelector("#admin-products-view").hidden = orders;
  document.querySelector("#admin-orders-view").hidden = !orders;
}));
document.querySelector("#add-product").addEventListener("click", () => editProduct());
document.querySelector("#cancel-edit").addEventListener("click", resetProductEditor);
document.querySelector("#admin-products-list").addEventListener("click", async (event) => {
  const edit = event.target.closest("[data-edit]");
  const remove = event.target.closest("[data-delete]");
  if (edit) editProduct(getProducts().find((product) => product.id === edit.dataset.edit));
  if (remove && window.confirm("Ushbu mahsulotni o‘chirmoqchimisiz?")) {
    try {
      if (supabaseConfigured) {
        await callEdgeFunction(adminFunctionUrl, { action: "delete-product", id: remove.dataset.delete, password: adminSessionPassword });
      }
      api.products.remove(remove.dataset.delete);
      if (cloudProductsCache) cloudProductsCache = cloudProductsCache.filter((product) => product.id !== remove.dataset.delete);
      if (cart[remove.dataset.delete]) delete cart[remove.dataset.delete];
      saveCart();
      refreshCatalog();
      resetProductEditor();
      showToast("Mahsulot o‘chirildi.");
    } catch (error) {
      showToast(error.message);
    }
  }
});

document.querySelector("#product-editor").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const notice = document.querySelector("#editor-notice");
  const values = new FormData(form);
  const imageFile = values.get("imageFile");
  let image = form.dataset.currentImage || "";
  if (values.get("image")) image = String(values.get("image")).trim();
  if (imageFile instanceof File && imageFile.size > 0) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(imageFile.type)) {
      notice.textContent = "Rasm JPG, PNG yoki WebP formatida bo‘lishi kerak.";
      return;
    }
    if (imageFile.size > 1_500_000) {
      notice.textContent = "Rasm 1.5 MB dan kichik bo‘lishi kerak.";
      return;
    }
    image = await resizeImageForStorage(imageFile).catch((error) => {
      notice.textContent = error.message;
      return null;
    });
    if (image === null) return;
  }

  const product = {
    id: String(values.get("id") || `product-${Date.now()}`),
    name: String(values.get("name")).trim(),
    category: String(values.get("category")),
    unit: String(values.get("unit")).trim(),
    stock: Number(values.get("stock")),
    retail: Number(values.get("retail")),
    wholesale: Number(values.get("wholesale")),
    wholesaleThreshold: Number(values.get("wholesaleThreshold")),
    description: String(values.get("description")).trim(),
    image,
  };
  if (![product.stock, product.retail, product.wholesale, product.wholesaleThreshold].every(Number.isFinite) || product.stock < 0 || product.retail < 0 || product.wholesale < 0 || product.wholesaleThreshold < 1) {
    notice.textContent = "Qoldiq va narxlar manfiy bo‘lmasin, optom chegarasi esa kamida 1 bo‘lsin.";
    return;
  }
  try {
    if (supabaseConfigured) {
      await callEdgeFunction(adminFunctionUrl, { action: "upsert-product", product: getCloudProductRow(product), password: adminSessionPassword });
    }
    api.products.save(product);
    if (cloudProductsCache) {
      const index = cloudProductsCache.findIndex((item) => item.id === product.id);
      if (index < 0) cloudProductsCache.unshift(product);
      else cloudProductsCache[index] = product;
    }
    refreshCatalog();
    resetProductEditor();
    showToast("Mahsulot saqlandi.");
  } catch (error) {
    notice.textContent = error.message;
  }
});

document.querySelector("#admin-orders-list").addEventListener("change", async (event) => {
  const select = event.target.closest("[data-order-status]");
  if (!select) return;
  try {
    if (supabaseConfigured) {
      await callEdgeFunction(adminFunctionUrl, { action: "set-order-status", id: select.dataset.orderStatus, status: select.value, password: adminSessionPassword });
    }
    api.orders.setStatus(select.dataset.orderStatus, select.value);
    renderAdminOrders();
    showToast("Buyurtma holati yangilandi.");
  } catch (error) {
    showToast(error.message);
  }
});

document.querySelector(".mobile-menu").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  document.querySelector(".navigation").classList.toggle("open", !expanded);
});
document.querySelectorAll(".navigation a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".navigation").classList.remove("open");
  document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
if (location.protocol === "file:") document.querySelector("#file-warning").hidden = false;
try {
  renderCategories();
  renderProducts();
  renderCart();
  if (location.hash === "#admin") openAdmin();
} catch (error) {
  showToast(error.message);
}
if (cloudConfigIncomplete) {
  showToast("Supabase sozlamalari to‘liq emas. Bulut ulanishi uchun URL va anon key ikkalasini ham kiriting.");
} else if (supabaseConfigured) {
  syncCloudProducts();
}
