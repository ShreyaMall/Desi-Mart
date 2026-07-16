// ══════════════════════════════════════════════════════
//  api.js — Desi-Mart Laravel Backend Connection Layer
// ══════════════════════════════════════════════════════
//
// Vite dev proxy use karne ki wajah se sirf '/api' likhna kaafi hai.
// Production mein VITE_API_BASE_URL .env se aayega.
// Development mein Vite proxy /api → http://127.0.0.1:8000/api forward kar deta hai.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

// ── Request Timeout Helper ─────────────────────────────────────────
// fetch() ka default koi timeout nahi hota — yeh wrapper 10 seconds mein cancel kar deta hai
async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("Request timed out. Server se response nahi mila.");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// ── Response Handler ───────────────────────────────────────────────
// Har API response ke liye ek common handler
// 2xx → data return karo
// 4xx/5xx → meaningful error throw karo
async function handleResponse(res) {
  if (res.ok) {
    // Content-Type check karo — kuch responses empty body de sakte hain
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await res.json();
    }
    return null;
  }
  // Error response handle karo
  let errorMsg = `Server error: ${res.status}`;
  try {
    const errData = await res.json();
    errorMsg = errData.message || errData.error || errorMsg;
  } catch {
    // JSON parse nahi hua — default message use karo
  }
  throw new Error(errorMsg);
}

// ── Default Headers ────────────────────────────────────────────────
function getHeaders(extra = {}) {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...extra,
  };
}

// ══════════════════════════════════════════════════════
//  PRICE FORMATTER
// ══════════════════════════════════════════════════════
// Laravel se price string aata hai jaise "209.00"
// Isko Number() se number banao, phir toFixed(2) se 2 decimal tak round karo
// Isse kabhi ".00.00" jaisi double decimal problem nahi aayegi
export function formatPrice(price) {
  return Number(price).toFixed(2);
}

// ══════════════════════════════════════════════════════
//  PRODUCTS API
// ══════════════════════════════════════════════════════

// ── fetchProducts ──────────────────────────────────────────────────
// GET /api/products                   — saare products
// GET /api/products?category=slug     — specific category ke products
export async function fetchProducts(category = null) {
  try {
    const url = category
      ? `${API_BASE_URL}/products?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/products`;

    const res = await fetchWithTimeout(url);
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchProducts error:", error.message);
    return [];
  }
}

// ── fetchProductsBySection ────────────────────────────────────────
// GET /api/products?section=prefix    — section prefix se products (jaise 'fg', 'tp')
export async function fetchProductsBySection(sectionPrefix) {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/products?section=${encodeURIComponent(sectionPrefix)}`
    );
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchProductsBySection error:", error.message);
    return [];
  }
}

// ── fetchProductById ──────────────────────────────────────────────
// GET /api/products/:id               — single product by ID or slug
export async function fetchProductById(id) {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/products/${id}`);
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchProductById error:", error.message);
    return null;
  }
}

// ── searchProducts ────────────────────────────────────────────────
// GET /api/products?search=query      — search se products dhundho
// Returns: array of matching products
export async function searchProducts(query) {
  if (!query || query.trim().length < 2) return [];
  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/products?search=${encodeURIComponent(query.trim())}`
    );
    return await handleResponse(res);
  } catch (error) {
    console.error("searchProducts error:", error.message);
    return [];
  }
}

// ── fetchCategories ────────────────────────────────────────────────
// GET /api/categories                 — saari categories ki list
export async function fetchCategories() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/categories`);
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchCategories error:", error.message);
    return [];
  }
}

// ══════════════════════════════════════════════════════
//  ORDERS API
// ══════════════════════════════════════════════════════

// ── placeOrder ────────────────────────────────────────────────────
// POST /api/orders                    — Laravel mein order save karo
//
// orderData structure:
// {
//   customer: { fullName, email, phone, address1, address2, city, state, pincode, country },
//   items: [{ name, price, qty, image }],
//   paymentMethod: "cod" | "upi" | "card",
//   subtotal: Number,
//   deliveryCharge: Number,
//   totalAmount: Number,
// }
//
// Laravel response expected:
// { success: true, order_id: 123, message: "Order placed successfully" }
export async function placeOrder(orderData) {
  const res = await fetchWithTimeout(
    `${API_BASE_URL}/orders`,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(orderData),
    },
    15000 // Order ke liye 15 second timeout — thoda zyada time dete hain
  );
  return await handleResponse(res);
  // Note: error ko yahan catch nahi kar rahe
  // CheckoutPage mein try/catch se handle hoga taaki user ko proper error message dikhe
}