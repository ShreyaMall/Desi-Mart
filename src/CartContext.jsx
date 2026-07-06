import { createContext, useContext, useState } from "react";
import { useNotification } from "./NotificationContext";

// Global cart context banaya — poori app mein accessible hoga
const CartContext = createContext();

export function CartProvider({ children }) {
  // cartItems — saare cart products ki list
  const [cartItems, setCartItems] = useState([]);

  // isCartOpen — cart drawer khula hai ya band
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Notification context se addNotification function lo
  const { addNotification } = useNotification();

  // addToCart — product cart mein add karo
  // qty default 1 hai
  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      // Check karo — kya ye product pehle se cart mein hai?
      const existing = prev.find((item) => item.name === product.name);
      if (existing) {
        // Agar hai toh sirf qty add karo
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      // Nahi hai toh naya product add karo
      return [...prev, { ...product, qty }];
    });

    // Notification trigger karo
    addNotification({
      title: "Added to Cart 🛒",
      message: `${product.name} cart mein add ho gaya!`,
    });

    // Product add hote hi cart drawer kholo
    setIsCartOpen(true);
  };

  // removeFromCart — naam se product hatao
  const removeFromCart = (name) => {
    setCartItems((prev) => prev.filter((item) => item.name !== name));
  };

  // updateCartQty — cart drawer se qty change karo
  // agar qty 0 se kam ho toh item hata do
  const updateCartQty = (name, qty) => {
    if (qty < 1) {
      removeFromCart(name);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, qty } : item
      )
    );
  };

  // Cart drawer open/close functions
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // cartCount — total items count (badge pe dikhta hai)
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // cartTotal — total price
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  // getCartQty — kisi specific product ki cart qty nikalo
  const getCartQty = (name) => {
    const item = cartItems.find((i) => i.name === name);
    return item ? item.qty : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateCartQty,
        cartCount,
        cartTotal,
        isCartOpen,
        openCart,
        closeCart,
        getCartQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}