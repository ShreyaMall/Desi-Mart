import { useState } from "react";
import { createPortal } from "react-dom";
import { useWishlist } from "./WishlistContext";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";
import "./WishlistDropdown.css";

function WishlistDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { wishlistItems, wishlistCount, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (item) => {
    addToCart(item, 1);
    showToast({
      message: `${item.name} !`,
      type: "success",
      img: item.img || item.image,
    });
  };

  const handleRemove = (item) => {
    removeFromWishlist(item.name, item);
  };

  const portalTarget = document.getElementById("wishlist-portal");

  return (
    <div className="wishlist-dropdown-wrap">
      <button className="action-btn" onClick={() => setIsOpen(!isOpen)}>
        <svg className="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        Wishlist
        {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
      </button>

      {/* ── Wishlist panel — ab Portal se document.body mein bahar render hoga ── */}
      {isOpen && portalTarget && createPortal(
        <>
          <div className="wishlist-overlay" onClick={() => setIsOpen(false)} />
          <div className="wishlist-panel">
            <div className="wishlist-panel-header">
              <h3>Your Wishlist ({wishlistCount})</h3>
              <button className="wishlist-close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>

            {wishlistItems.length === 0 ? (
              <p className="wishlist-empty">Your wishlist is empty</p>
            ) : (
              <div className="wishlist-items-list">
                {wishlistItems.map((item, index) => (
                  <div className="wishlist-item" key={index}>
                    <img src={item.img || item.image} alt={item.name} className="wishlist-item-img" />
                    <div className="wishlist-item-info">
                      <p className="wishlist-item-name">{item.name}</p>
                      <span className="wishlist-item-price">₹{item.price}.00</span>
                      <button
                        className="wishlist-add-to-cart-btn"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                    <button
                      className="wishlist-item-remove"
                      onClick={() => handleRemove(item)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>,
        portalTarget
      )}
    </div>
  );
}

export default WishlistDropdown;