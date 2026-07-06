import { createContext, useContext, useState } from "react";
import { useToast } from "./ToastContext";

const WishlistContext = createContext();
export function WishlistProvider({ children }) {

  const [wishlistItems, setWishlistItems] = useState([]);
  const { showToast } = useToast();
  const toggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.name === product.name);

      if (exists) {
 
        showToast({
          message: `${product.name} wishlist se remove ho gaya!`,
          type: "remove", // grey color wala toast
          img: product.img || product.image,
        });

        return prev.filter((item) => item.name !== product.name);
      }

      showToast({
        message: `${product.name} wishlist mein add ho gaya!`,
        type: "wishlist", 
        img: product.img || product.image,
      });

      return [...prev, product];
     
    });
  };

  const removeFromWishlist = (name, product) => {

    showToast({
      message: `${name} wishlist se remove ho gaya!`,
      type: "remove",
      img: product?.img || product?.image,
      // agar product undefined/null ho, toh error nahi aayega
    });

    setWishlistItems((prev) => prev.filter((item) => item.name !== name));
  };

  const isInWishlist = (name) => wishlistItems.some((item) => item.name === name);

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlist, removeFromWishlist, isInWishlist, wishlistCount }}
    >
      {children}
      {/* children = jo bhi is Provider ke andar wrap hai (poori App) */}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}