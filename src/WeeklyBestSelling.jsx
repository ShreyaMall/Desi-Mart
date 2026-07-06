import { useState } from "react";
import { productTabs, productsByTab } from "./productsData";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";
import { useWishlist } from "./WishlistContext";

function WeeklyBestSelling() {
  const [activeTab, setActiveTab] = useState("Frozen Foods");
  const [addedItems, setAddedItems] = useState({});

  // ✅ getCartQty aur updateCartQty — cart sync ke liye
  const { addToCart, getCartQty, updateCartQty } = useCart();
  const { showToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Local qty — sirf tab jab product cart mein nahi hai
  const [localQty, setLocalQty] = useState({});

  // Qty nikalo — cart mein hai toh cart ki, warna local
  const getQty = (key, name) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) return cartQty;
    return localQty[key] || 1;
  };

  // Qty update karo
  const updateQty = (key, name, delta) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) {
      // ✅ Cart mein hai toh cart update karo
      updateCartQty(name, Math.max(1, cartQty + delta));
    } else {
      // Cart mein nahi hai toh local update karo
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
    // ✅ Toast notification
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  const handleWishlist = (product) => {
    toggleWishlist({ ...product, img: product.image });
  };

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
        {(productsByTab[activeTab] || []).map((product, index) => {
          const key = `${activeTab}-${index}`;
          return (
            <div className="product-card" key={key}>
              <div className="product-image-wrap">
                <span className="product-discount">{product.discount}</span>
                <img src={product.image} alt={product.name} />
                <div className="product-hover-actions">
                  <button
                    className="hover-icon-btn"
                    title="Add to Wishlist"
                    onClick={() => handleWishlist(product)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24"
                      fill={isInWishlist(product.name) ? "#ff4444" : "none"}
                      stroke={isInWishlist(product.name) ? "#ff4444" : "currentColor"}
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                  <button className="hover-icon-btn" title="Compare">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="17 1 21 5 17 9"/>
                      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                      <polyline points="7 23 3 19 7 15"/>
                      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                    </svg>
                  </button>
                  <button className="hover-icon-btn" title="Quick View">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                </div>
              </div>

              <h4 className="product-name">{product.name}</h4>
              <p className="product-weight">{product.weight}</p>
              <div className="product-price">
                <span className="price-new">₹{product.price.toFixed(2)}</span>
                <span className="price-old">₹{product.oldPrice.toFixed(2)}</span>
              </div>

              <div className="product-actions">
                <div className="qty-box">
                  {/* ✅ Cart ki qty sync hogi */}
                  <span className="qty-number">{getQty(key, product.name)}</span>
                  <div className="qty-arrows-box">
                    <button className="qty-btn" onClick={() => updateQty(key, product.name, -1)}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                    <button className="qty-btn" onClick={() => updateQty(key, product.name, 1)}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  className={`add-btn ${addedItems[key] ? "added" : ""}`}
                  onClick={() => handleAddToCart({ ...product, img: product.image }, key)}
                >
                  {addedItems[key] ? (
                    <>
                      Added
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </>
                  ) : (
                    <>
                      Add
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                    </>
                  )}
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