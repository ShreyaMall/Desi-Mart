// React ke 3 cheezein import kar rahe hain:
// createContext → ek naya Context banane ke liye (global data store jaisa)
// useContext    → us Context ka data kisi bhi component mein access karne ke liye
// useState      → component ke andar state (changeable data) rakhne ke liye
import { createContext, useContext, useState } from "react";

// CartContext banaya — yeh ek "shared box" hai
// isme cart ka sara data aur functions rakhe jayenge
// koi bhi component is box se data le sakta hai bina props pass kiye
const CartContext = createContext();

// CartProvider — yeh ek wrapper component hai
// jitne bhi components iske andar honge (children),
// wo sab CartContext ka data access kar sakenge
// main.jsx mein <CartProvider> se poora <App /> wrap kiya hua hai
export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);
  // cartItems → cart mein abhi kitne products hain, unka array
  // shuru mein khali array [] hai
  // har product aisa dikhta hai: { name, price, qty, image, ... }

  const [isCartOpen, setIsCartOpen] = useState(false);
  // isCartOpen → cart dropdown/panel abhi khula hua hai ya band
  // false = band, true = khula
  // jab bhi koi product add hota hai, cart automatically khul jaata hai

  // ─── addToCart ──────────────────────────────────────────────
  // Product cart mein add karne ka function
  // Parameters:
  //   product → jo item add karni hai (name, price, image etc.)
  //   qty     → kitni quantity add karni hai (default 1)
  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      // prev → cartItems ki abhi ki value (purani state)

      const existing = prev.find((item) => item.name === product.name);
      // existing → check karo ki kya yeh product pehle se cart mein hai
      // matching naam se hoti hai — agar same naam ka product mila to existing = woh item
      // agar nahi mila to existing = undefined

      if (existing) {
        // product pehle se cart mein hai — sirf quantity badhao, duplicate mat banao
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, qty: item.qty + qty }
            // ...item → purani saari details waise hi rakho
            // qty: item.qty + qty → purani qty mein nai qty jodo
            : item
            // doosre products ko bilkul mat chhuo
        );
      }

      // product pehle cart mein nahi tha — nayi entry banao
      return [...prev, { ...product, qty }];
      // ...prev → purane saare items waise hi rakho
      // { ...product, qty } → naya product add karo uski quantity ke saath
    });
  };

  // ─── removeFromCart ─────────────────────────────────────────
  // Cart se koi product bilkul hata dene ke liye
  // Parameter: name → jis product ka naam hai usse filter out karo
  const removeFromCart = (name) => {
    setCartItems((prev) => prev.filter((item) => item.name !== name));
    // filter → sirf woh items rakho jinका naam match nahi karta
    // matlab jis naam ka product remove karna hai, woh chhoot jaayega
  };

  // ─── updateCartQty ──────────────────────────────────────────
  // Cart ke andar kisi existing product ki quantity change karne ke liye
  // (CartDropdown mein + / - buttons se yeh call hota hai)
  // Parameters:
  //   name → kaunsa product update karna hai
  //   qty  → nai quantity kya hogi
  const updateCartQty = (name, qty) => {
    if (qty < 1) {
      removeFromCart(name);
      // agar quantity 0 ya negative ho jaaye to product hata do
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.name === name
          ? { ...item, qty }
          // matching product ki qty update karo
          : item
          // baaki sab waise hi
      )
    );
  };

  // ─── Cart open/close helpers ────────────────────────────────
  const openCart = () => setIsCartOpen(true);
  // cart panel manually kholne ke liye (cart icon click hone par)

  const closeCart = () => setIsCartOpen(false);
  // cart panel band karne ke liye (X button ya overlay click par)

  // ─── Computed values ────────────────────────────────────────
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  // cartCount → cart mein total kitne items hain (quantity ka total)
  // reduce → array ke saare items ka sum nikalta hai
  // jaise [qty:2, qty:3] → cartCount = 5
  // yeh Cart icon ke badge mein dikhta hai

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );
  // cartTotal → cart ka total amount (price × quantity ka sum)
  // jaise [{price:29, qty:2}, {price:50, qty:1}] → total = 58+50 = 108
  // yeh CartDropdown ke footer mein "Total: ₹108" dikhata hai

  // ─── getCartQty ─────────────────────────────────────────────
  // Kisi specific product ki cart mein quantity check karne ke liye
  // Parameter: name → product ka naam
  // Return: qty (number) ya 0 agar cart mein nahi hai
  // Use case: product card pe dikhana ki "yeh item 2 qty mein cart mein hai"
  const getCartQty = (name) => {
    const item = cartItems.find((i) => i.name === name);
    return item ? item.qty : 0;
    // item mila → uski qty return karo
    // item nahi mila → 0 return karo
  };
  
  const clearCart = () => {
  setCartItems([]);
  };

  return (
    // CartContext.Provider → yeh "shared box" ka actual wrapper hai
    // value={...} → yeh sab cheezein context mein daal rahe hain
    // jo bhi component useCart() call karega, use yeh sab milega
    <CartContext.Provider
      value={{
        cartItems,      // cart mein products ka array
        addToCart,      // product add karne ka function
        removeFromCart, // product hatane ka function
        updateCartQty,  // quantity update karne ka function
        cartCount,      // total items count (badge ke liye)
        cartTotal,      // total amount (footer ke liye)
        isCartOpen,     // cart panel khula hai ya band
        openCart,       // cart kholne ka function
        closeCart,      // cart band karne ka function
        getCartQty,     // specific product ki qty check karne ke liye
        clearCart,
      }}
    >
      {children}
      {/* children → matlab jo bhi is Provider ke andar wrap kiya hua hai
          (poora App) — unhe upar wali saari values accessible ho jaati hain */}
    </CartContext.Provider>
  );
}

// useCart — ek custom hook
// kisi bhi component mein sirf "const { addToCart } = useCart()" likhne se
// CartContext ka data mil jaata hai, bina Context import kiye
// yeh convenience ke liye banaya gaya hai
export function useCart() {
  return useContext(CartContext);
}