// SearchPage.jsx — Search Results Page
// Jab user Header mein search kare toh yeh page dikhega
// URL: /search?q=<query>

import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { searchProducts, formatPrice } from "./api";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";
import Header from "./Header";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  // searchParams → URL ke query params access karne ke liye
  // /search?q=milk → searchParams.get("q") = "milk"

  const query = searchParams.get("q") || "";
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addedItems, setAddedItems] = useState({});

  // Query change hone par search karo
  useEffect(() => {
    if (!query) return;
    const doSearch = async () => {
      setLoading(true);
      setResults([]);
      const data = await searchProducts(query);
      setResults(data);
      setLoading(false);
    };
    doSearch();
  }, [query]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  return (
    <div>
      <Header />
      <div style={{ padding: "24px 60px 60px", background: "#f4f5f7", minHeight: "100vh" }}>

        {/* Breadcrumb */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px", fontSize: "14px", color: "#888" }}>
          <Link to="/" style={{ color: "#5a9c2f", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <span>Search</span>
        </div>

        <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px", fontFamily: "'Inter', sans-serif" }}>
          Search Results for: <span style={{ color: "#5a9c2f" }}>"{query}"</span>
        </h1>

        {loading && (
          <p style={{ textAlign: "center", padding: "40px", color: "#666", fontFamily: "'Inter', sans-serif" }}>
            Searching...
          </p>
        )}

        {!loading && results.length === 0 && query && (
          <div style={{ textAlign: "center", padding: "60px", fontFamily: "'Inter', sans-serif" }}>
            <p style={{ fontSize: "18px", color: "#666" }}>
              "{query}" ke liye koi product nahi mila.
            </p>
            <Link to="/" style={{
              display: "inline-block", marginTop: "16px", padding: "10px 24px",
              background: "#5a9c2f", color: "#fff", borderRadius: "8px",
              textDecoration: "none", fontWeight: 600
            }}>
              Home Pe Jaao
            </Link>
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <p style={{ marginBottom: "20px", color: "#666", fontFamily: "'Inter', sans-serif" }}>
              {results.length} result{results.length !== 1 ? "s" : ""} found
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "20px"
            }}>
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product/${product.category}/${product.slug}`)}
                  style={{
                    background: "#fff", borderRadius: "12px", padding: "16px",
                    cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: "100%", height: "140px", objectFit: "contain", borderRadius: "8px" }}
                  />
                  <h4 style={{ margin: "10px 0 4px", fontSize: "14px", fontWeight: 600, color: "#333" }}>
                    {product.name}
                  </h4>
                  <p style={{ fontSize: "12px", color: "#999", marginBottom: "8px" }}>
                    {product.weight}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, color: "#5a9c2f" }}>
                      ₹{formatPrice(product.price)}
                    </span>
                    <span style={{ fontSize: "12px", color: "#aaa", textDecoration: "line-through" }}>
                      ₹{formatPrice(product.old_price)}
                    </span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                    style={{
                      width: "100%", marginTop: "12px", padding: "8px",
                      background: addedItems[product.id] ? "#7ec84a" : "#5a9c2f",
                      color: "#fff", border: "none", borderRadius: "8px",
                      fontWeight: 600, cursor: "pointer", fontSize: "13px",
                      transition: "background 0.2s"
                    }}
                  >
                    {addedItems[product.id] ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
