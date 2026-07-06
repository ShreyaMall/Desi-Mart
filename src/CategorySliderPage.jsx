import { useParams, Link } from "react-router-dom";
// useParams -> URL se dynamic value (jaise categoryName) nikalne ke liye
// Link -> React Router ka navigation link (normal <a> tag ki jagah, page reload nahi hota)

import { useState } from "react";
// useState -> component ke andar state (data jo change hota rehta hai) manage karne ke liye

import { categorySliderProductsData, categorySliderDisplayNames } from "./categorySliderProductsData";
// Yeh dono ek data file se import ho rahe hain:
// categorySliderProductsData -> har category ke products ka list (object of arrays)

import { useCart } from "./CartContext";
// Cart wala custom Context hook -> cart mein add/remove karne ke functions milte hain

import { useWishlist } from "./WishlistContext";
// Wishlist wala custom Context hook -> wishlist toggle karne ke liye

import { useToast } from "./ToastContext";
// Toast notification dikhane wala Context hook (jaise "Item added" wali chhoti popup)

import "./CategoryPage.css";
// Styling file import ho rahi hai

export default function CategorySliderPage() {
  const { categoryName } = useParams();
  // URL se category ka naam nikal rahe hain
  // jaise agar route hai "/category/:categoryName" aur URL hai "/category/grocery"
  // toh categoryName = "grocery" milega

  const { addToCart } = useCart();
  // CartContext se addToCart function le rahe hain

  const { toggleWishlist, isInWishlist } = useWishlist();
  // WishlistContext se do cheezein le rahe hain:
  // toggleWishlist -> item ko wishlist mein add/remove karta hai
  // isInWishlist -> check karta hai ki item already wishlist mein hai ya nahi

  const { showToast } = useToast();
  // Toast dikhane ka function

  const [quantities, setQuantities] = useState({});
  // Har product ki quantity store karne ke liye ek object
  // jaise: { productId1: 2, productId2: 1 }

  const [addedItems, setAddedItems] = useState({});
  // Track karta hai ki kaunsa product abhi "Added" state mein hai (button text change karne ke liye)

  const products = categorySliderProductsData[categoryName] || [];
  // Current category ke products nikal rahe hain
  // Agar category exist nahi karti toh empty array []

  const displayName = categorySliderDisplayNames[categoryName] || "Category";
  // Category ka display name, warna default "Category"

  const getQty = (id) => quantities[id] || 1;
  // Kisi bhi product ki current quantity return karta hai
  // Agar set nahi hai toh default 1

  const updateQty = (id, delta) => {
    // Quantity badhane/ghatane ka function
    // delta = +1 ya -1
    setQuantities((prev) => ({
      ...prev,
      // purani saari quantities waise hi rakho
      [id]: Math.max(1, (prev[id] || 1) + delta),
      // is product ki quantity update karo, lekin minimum 1 se kam na ho
    }));
  };

  const handleAddToCart = (product) => {
    addToCart(product, getQty(product.id));
    // Cart mein product add karo uski current quantity ke saath

    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    // Button ka text "Added" kar do

    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
    // 1.5 second baad button wapas "Add To Cart" ho jayega

    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
    // Success toast dikhao product image ke saath
  };

  const handleWishlist = (product) => {
    toggleWishlist({ ...product, img: product.image });
    // Product object copy karke usmein "img" key add kar rahe hain
    // (kyunki WishlistContext shayad "img" naam expect karta hai, product mein "image" hai)
  };

  return (
    <div className="catpage-section">

      {/* Breadcrumb: Home > CategoryName */}
      <div className="catpage-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>{displayName}</span>
      </div>

      <h1 className="catpage-title">{displayName}</h1>
      {/* Category ka heading */}

      <p className="catpage-count">Showing {products.length} results</p>
      {/* Total kitne products hain, wo count dikha rahe hain */}

      <div className="catpage-grid">
        {products.map((product) => (
          // Har product ke liye ek card banayenge
          <div className="catpage-card" key={product.id}>

            <div className="catpage-img-wrap">
              <span className="catpage-discount">{product.discount}</span>
              {/* Discount badge, jaise "20% OFF" */}

              <img src={product.image} alt={product.name} />
              {/* Product image */}

              <div className="catpage-hover-actions">
                {/* Image ke upar hover karne par dikhne wale icons */}

                <button
                  className="catpage-icon-btn"
                  title="Wishlist"
                  onClick={() => handleWishlist(product)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24"
                    fill={isInWishlist(product.name) ? "#ff4444" : "none"}
                    stroke={isInWishlist(product.name) ? "#ff4444" : "currentColor"}
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                  {/* Heart icon - agar wishlist mein hai toh red fill, warna outline */}
                </button>

                <button className="catpage-icon-btn" title="Compare">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="17 1 21 5 17 9"/>
                    <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                    <polyline points="7 23 3 19 7 15"/>
                    <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                  </svg>
                  {/* Compare icon - abhi sirf UI hai, koi onClick function nahi hai */}
                </button>

                <button className="catpage-icon-btn" title="Quick View">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  {/* Eye icon (Quick View) - isme bhi abhi koi function attach nahi hai */}
                </button>
              </div>
            </div>

            <h4 className="catpage-name">{product.name}</h4>
            {/* Product ka naam */}

            <p className="catpage-weight">{product.weight}</p>
            {/* Product ka weight, jaise "500g" */}

            <div className="catpage-price">
              <span className="catpage-price-new">₹{product.price}.00</span>
              {/* Current/discounted price */}
              <span className="catpage-price-old">₹{product.oldPrice}.00</span>
              {/* Original price (cut hui hui dikhegi CSS se, strikethrough) */}
            </div>

            <div className="catpage-actions">
              <div className="catpage-qty">
                <span>{getQty(product.id)}</span>
                {/* Current quantity number */}

                <div className="catpage-qty-arrows">
                  <button onClick={() => updateQty(product.id, -1)}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                    {/* Down arrow -> quantity ghatao */}
                  </button>
                  <button onClick={() => updateQty(product.id, 1)}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="18 15 12 9 6 15"/>
                    </svg>
                    {/* Up arrow -> quantity badhao */}
                  </button>
                </div>
              </div>

              <button
                className={`catpage-add-btn ${addedItems[product.id] ? "added" : ""}`}
                onClick={() => handleAddToCart(product)}
              >
                {addedItems[product.id] ? "Added" : "Add To Cart"}
                {/* Agar item abhi add hua hai toh "Added" dikhao, warna "Add To Cart" */}

                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                {/* Shopping cart icon */}
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}