const API_BASE_URL = "http://127.0.0.1:8000/api";

// ✅ NAYA HELPER — price ko hamesha sahi format mein dikhata hai
// Laravel se price string ki tarah aata hai jaise "209.00"
// Isko Number() se number banao, phir toFixed(2) se 2 decimal tak round karo
// Isse kabhi ".00.00" jaisi double decimal problem nahi aayegi
export function formatPrice(price) {
  return Number(price).toFixed(2);
}

export async function fetchProducts(category = null) {
  try {
    const url = category
      ? `${API_BASE_URL}/products?category=${category}`
      : `${API_BASE_URL}/products`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch products");
    return await res.json();
  } catch (error) {
    console.error("fetchProducts error:", error);
    return [];
  }
}

export async function fetchProductsBySection(sectionPrefix) {
  try {
    const res = await fetch(`${API_BASE_URL}/products?section=${sectionPrefix}`);
    if (!res.ok) throw new Error("Failed to fetch section products");
    return await res.json();
  } catch (error) {
    console.error("fetchProductsBySection error:", error);
    return [];
  }
}

export async function fetchProductById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error("Product not found");
    return await res.json();
  } catch (error) {
    console.error("fetchProductById error:", error);
    return null;
  }
}