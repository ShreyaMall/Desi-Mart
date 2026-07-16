import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";
import { useWishlist } from "./WishlistContext";
import { fetchProducts, formatPrice } from "./api";

const tabToSlug = {
  "Frozen Foods": "frozen-foods",
  "Diet Foods": "diet-foods",
  "Healthy Foods": "healthy-foods",
  "Vitamin Items": "vitamin-items",
};

const productTabs = Object.keys(tabToSlug);

function WeeklyBestSelling() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Frozen Foods");
  const [addedItems, setAddedItems] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, getCartQty, updateCartQty } = useCart();
  const { showToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [localQty, setLocalQty] = useState({});

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const slug = tabToSlug[activeTab];
      const data = await fetchProducts(slug);
      setProducts(data);
      setLoading(false);
    };
    loadData();
  }, [activeTab]);

  const getQty = (key, name) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) return cartQty;
    return localQty[key] || 1;
  };

  const updateQty = (key, name, delta) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) {
      updateCartQty(name, Math.max(1, cartQty + delta));
    } else {
      setLocalQty((prev) => ({
        ...prev,
        [key]: Math.max(1, (prev[key] || 1) + delta),
      }));
    }
  };

  const handleAddToCart = (product, key) => {
    addToCart(product, getQty(key, product.name));
    setAddedItems((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [key]: false }));
    }, 1500);
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  const handleWishlist = (product) => {
    toggleWishlist({ ...product, img: product.image });
  };

  if (loading) return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;

  return (
    <div className="weekly-section">
      <div className="weekly-header">
        <h2 className="weekly-title">Weekly Best Selling Groceries</h2>
        <div className="weekly-tabs">
          {productTabs.map((tab) => (
            <button
              key={tab}
              className={`weekly-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="weekly-grid">
        {products.map((product, index) => {
          const key = `${activeTab}-${index}`;
          return (
            <div className="product-card" key={key} onClick={() => navigate(`/product/${product.category}/${product.slug}`)} style={{ cursor: 'pointer' }}>
              <div className="product-image-wrap">
                <span className="product-discount">{product.discount}</span>
                <img src={product.image} alt={product.name} />
                <div className="product-hover-bar">
  <button
    title="Wishlist"
    onClick={(e) => {
      e.stopPropagation();
      handleWishlist(product);
    }}
  >
    <svg width="20" height="20" viewBox="0 0 24 24"
      fill={isInWishlist(product.name) ? "#fff" : "none"}
      stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  </button>
  <button title="Compare" onClick={(e) => e.stopPropagation()}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 1l4 4-4 4"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <path d="M7 23l-4-4 4-4"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  </button>
  <button title="Quick View" onClick={(e) => e.stopPropagation()}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  </button>
</div>
              </div>

              <h4 className="product-name">{product.name}</h4>
              <p className="product-weight">{product.weight}</p>
              <div className="product-price">
                {/* ✅ formatPrice use kiya */}
                <span className="price-new">₹{formatPrice(product.price)}</span>
                <span className="price-old">₹{formatPrice(product.old_price)}</span>
              </div>

              <div className="product-actions" onClick={(e) => e.stopPropagation()}>
                <div className="qty-box">
                  <span className="qty-number">{getQty(key, product.name)}</span>
                  <div className="qty-arrows-box">
                    <button className="qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(key, product.name, -1); }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                    <button className="qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(key, product.name, 1); }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  className={`add-btn ${addedItems[key] ? "added" : ""}`}
                  onClick={(e) => { e.stopPropagation(); handleAddToCart(product, key); }}
                >
                  {addedItems[key] ? "Added" : "Add"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WeeklyBestSelling;
