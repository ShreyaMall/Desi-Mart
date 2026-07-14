import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

function CartDropdown() {
  const navigate = useNavigate();
  <button
  className="cart-checkout-btn"
  onClick={() => {
    setIsOpen(false);
    navigate("/checkout");
  }}
>
  Proceed to Checkout
</button>

  const {
    cartItems,
    removeFromCart,
    updateCartQty,
    cartCount,
    cartTotal,
    isCartOpen,
    openCart,
    closeCart,
  } = useCart();

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  const portalTarget = document.getElementById("cart-portal");

  return (
    <>
      <button className="action-btn icon-only" onClick={openCart}>
        <svg className="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        {cartCount > 0 && <span className="badge">{cartCount}</span>}
      </button>

      {portalTarget && createPortal(
        <>
          <div
            className={`cart-overlay ${isCartOpen ? "active" : ""}`}
            onClick={closeCart}
          ></div>

          <div className={`cart-drawer ${isCartOpen ? "open" : ""}`}>

            <div className="cart-drawer-header">
              <h3 className="cart-drawer-title">Your Cart ({cartCount})</h3>
              <button className="cart-drawer-close" onClick={closeCart}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="cart-drawer-body">
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  <p>Aapka cart abhi khali hai</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div className="cart-item" key={item.name}>
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">₹{item.price}.00</p>
                      <div className="cart-item-qty">
                        <button onClick={() => updateCartQty(item.name, item.qty - 1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateCartQty(item.name, item.qty + 1)}>+</button>
                      </div>
                    </div>
                    <button
                      className="cart-item-remove"
                      onClick={() => removeFromCart(item.name)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-total-row">
                  <span>Total:</span>
                  <span className="cart-total-amount">₹{cartTotal.toFixed(2)}</span>
                </div>
                <button className="cart-checkout-btn" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
                <button className="cart-view-btn" onClick={closeCart}>
                  View Cart
                </button>
              </div>
            )}
          </div>
        </>,
        portalTarget
      )}
    </>
  );
}

export default CartDropdown;