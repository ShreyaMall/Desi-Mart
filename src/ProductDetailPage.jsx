// React Router se 3 cheezein import ki:
// useParams — URL se dynamic values nikalne ke liye
// Link — clickable breadcrumb links ke liye
// useNavigate — programmatically page navigate karne ke liye
import { useParams, Link, useNavigate } from "react-router-dom";

// useState — local state manage karne ke liye (qty, activeTab)
import { useState } from "react";

// Products ka data aur display names import kiye
// categoryProductsData — har category ke 12 products
// categoryDisplayNames — slug to human name conversion
import { categoryProductsData, categoryDisplayNames } from "./CategoryProductsData";

// Cart context — addToCart function lene ke liye
import { useCart } from "./CartContext";

// Wishlist context — toggle aur check karne ke liye
import { useWishlist } from "./WishlistContext";

// Toast context — popup notification dikhane ke liye
import { useToast } from "./ToastContext";

// CSS styling
import "./ProductDetailPage.css";

export default function ProductDetailPage() {

  // ── URL se values nikalo ──
  // Jaise URL hai: /product/maggie/maggie-3
  // toh categoryName = "maggie"
  //      productId   = "maggie-3"
  const { categoryName, productId } = useParams();

  // useNavigate — kisi aur page pe bhejne ke liye
  const navigate = useNavigate();

  // Cart se 2 cheezein lo:
  // addToCart — product cart mein dalne ka function
  // getCartQty — kisi product ki cart mein current qty
  const { addToCart, getCartQty } = useCart();
  // toggleWishlist — add/remove toggle
  // isInWishlist — check karo product wishlist mein hai ya nahi
  const { toggleWishlist, isInWishlist } = useWishlist();

  const { showToast } = useToast();

  // qty — kitne items add karne hain
  const [qty, setQty] = useState(1);

  // activeTab — kaunsa tab active hai
  // "details" | "additional" | "reviews"
  // shuru mein "details" tab active hogi
  const [activeTab, setActiveTab] = useState("details");

  // ── Product data nikalo ──

  // categoryName se us category ke saare products lo
  // agar category exist na kare toh empty array []
  const products = categoryProductsData[categoryName] || [];

  // products array mein se woh product dhundho
  // jiska id URL wale productId se match kare
  // find() — pehla matching element return karta hai
  const product = products.find((p) => p.id === productId);

  // Slug ko human readable naam mein convert karo
  // jaise "maggie" → "Maggie"
  // agar match na kare toh categoryName hi use karo
  const displayName = categoryDisplayNames[categoryName] || categoryName;

  // ── Error handling ──
  // Agar product nahi mila (galat URL) toh error page dikhao
  if (!product) {
    return (
      <div style={{ padding: "60px", textAlign: "center" }}>
        <h2>Product not received!</h2>
        <Link to="/"> Go to Home Page</Link>
      </div>
    );
  }

  // ── Event handlers ──

  // Cart mein add karne ka function
  const handleAddToCart = () => {
    // product aur current qty pass karo
    addToCart(product, qty);

    // Green toast popup dikhao
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  // Wishlist toggle function
  const handleWishlist = () => {
    // product mein img field add karo
    // (product me "image" key hai, wishlist "img" expect karta hai)
    toggleWishlist({ ...product, img: product.image });

    // Toast dikhao — add ya remove ke hisaab se
    showToast({
      // isInWishlist check karo TOGGLE se PEHLE
      // kyunki toggle ke baad state change ho jayegi
      message: isInWishlist(product.name)
        ? `${product.name} wishlist se remove ho gaya!`
        : `${product.name} wishlist mein add ho gaya!`,
      type: isInWishlist(product.name) ? "remove" : "wishlist",
      img: product.image,
    });
  };

  // Related products — same category ke baaki products
  // current product ko filter se hatao
  // slice(0, 5) — sirf pehle 5 lo thumbnail ke liye
  const relatedProducts = products
    .filter((p) => p.id !== productId)
    .slice(0, 5);

  // ── JSX — UI render karo ──
  return (
    <div className="pdp-section">

      {/* Breadcrumb — Home > Category > Product naam
          Link component — React Router ka, page reload nahi karta */}
      <div className="pdp-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        {/* Category page pe wapas jaane ka link */}
        <Link to={`/category-slider/${categoryName}`}>{displayName}</Link>
        <span>›</span>
        {/* Current product ka naam — sirf text, link nahi */}
        <span>{product.name}</span>
      </div>

      {/* 3 column layout:
          Left (480px) — Product image + thumbnails
          Middle (1fr) — Product details, price, actions
          Right (320px) — Available offers + safe checkout */}
      <div className="pdp-main">

        {/* ── LEFT COLUMN — Image ── */}
        <div className="pdp-img-col">

          {/* Main badi product image */}
          <div className="pdp-main-img-wrap">
            <img src={product.image} alt={product.name} className="pdp-main-img" />
          </div>

          {/* Thumbnail strip — related products ki chhoti images
              Click karne pe us product ka detail page khulega */}
          <div className="pdp-thumbs">
            {relatedProducts.map((rp) => (
              <div
                key={rp.id}
                className="pdp-thumb"
                // navigate() — React Router ka function
                // page reload nahi hoga, sirf URL change hoga
                onClick={() => navigate(`/product/${categoryName}/${rp.id}`)}
              >
                <img src={rp.image} alt={rp.name} />
              </div>
            ))}
          </div>
        </div>

        {/* ── MIDDLE COLUMN — Product Details ── */}
        <div className="pdp-info-col">

          {/* Category tag + Star rating row */}
          <div className="pdp-top-row">
            {/* Green category badge */}
            <span className="pdp-category-tag">{displayName}</span>

            <div className="pdp-stars">
              {/* ★★★☆☆ — 5 characters ko split karke map karo
                  filled star = ★ (yellow)
                  empty star = ☆ (grey) */}
              {'★★★☆☆'.split('').map((s, i) => (
                <span key={i} className={s === '★' ? 'pdp-star filled' : 'pdp-star'}>
                  {s}
                </span>
              ))}
              <span className="pdp-reviews">10 Reviews</span>
            </div>
          </div>

          {/* Product ka naam */}
          <h1 className="pdp-name">{product.name}</h1>

          {/* Short description */}
          <p className="pdp-desc">
            Desi Mart has brought to you the best quality {product.name}.
            Fresh and healthy product. Buy at the best price.
          </p>

          {/* Price section */}
          <div className="pdp-price-row">
            {/* Current price — red color mein */}
            <span className="pdp-price-new">₹{product.price}.00</span>
            {/* Old price — strikethrough */}
            <span className="pdp-price-old">₹{product.oldPrice}.00</span>
            {/* Discount badge */}
            <span className="pdp-discount-badge">{product.discount}</span>
          </div>

          {/* Actions row — Qty + Add To Cart + Wishlist */}
          <div className="pdp-actions">

            {/* Quantity selector */}
            <div className="pdp-qty-box">
              {/* Minus button — qty 1 se kam nahi jayegi */}
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>

              {/* padStart(2, '0') — "1" ko "01" bana deta hai
                  jaise screenshot mein "01" dikh raha tha */}
              <span>{String(qty).padStart(2, '0')}</span>

              {/* Plus button — qty badhao */}
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>

            {/* Add To Cart button — green */}
            <button className="pdp-add-btn" onClick={handleAddToCart}>
              Add To Cart
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>

            {/* Heart Wishlist button
                active class — red border lagega agar wishlist mein hai */}
            <button
              className={`pdp-wish-btn ${isInWishlist(product.name) ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"
                // Agar wishlist mein hai — red fill, warna outline
                fill={isInWishlist(product.name) ? "#e53935" : "none"}
                stroke={isInWishlist(product.name) ? "#e53935" : "currentColor"}
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Product meta information */}
          <div className="pdp-meta">
            {/* SKU — product ka unique code
                toUpperCase() — lowercase ko uppercase karta hai */}
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">SKU:</span>
              <span className="pdp-meta-value">DM-{product.id.toUpperCase()}</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Categories:</span>
              <span className="pdp-meta-value pdp-meta-green">{displayName}, Grocery</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Tags:</span>
              <span className="pdp-meta-value pdp-meta-green">fresh, organic, daily</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">LIFE:</span>
              <span className="pdp-meta-value">6 Months</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Type:</span>
              <span className="pdp-meta-value">Original</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Weight:</span>
              <span className="pdp-meta-value">{product.weight}</span>
            </div>
          </div>

          {/* Social action buttons */}
          <div className="pdp-social">
            {/* Wishlist button */}
            <button className="pdp-social-btn" onClick={handleWishlist}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Add To Wishlist
            </button>

            {/* Share button — abhi sirf UI */}
            <button className="pdp-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3"/>
                <circle cx="6" cy="12" r="3"/>
                <circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
              Share On Social
            </button>

            {/* Compare button — abhi sirf UI */}
            <button className="pdp-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="17 1 21 5 17 9"/>
                <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                <polyline points="7 23 3 19 7 15"/>
                <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
              </svg>
              Compare
            </button>
          </div>
        </div>

        {/* ── RIGHT COLUMN — Offers + Safe Checkout ── */}
        <div className="pdp-offers-col">

          {/* Available Offers box */}
          <div className="pdp-offers-box">
            <h3 className="pdp-offers-title">Available offers</h3>

            {/* Offer 1 — Gift icon */}
            <div className="pdp-offer-item">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12V22H4V12"/>
                <path d="M22 7H2v5h20V7z"/>
                <path d="M12 22V7"/>
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
              </svg>
              <p>Get 5% instant discount for the 1st Desi Mart Order using UPI T&C</p>
            </div>

            {/* Offer 2 — Credit card icon */}
            <div className="pdp-offer-item">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              <p>Flat ₹250 off on Credit Card EMI on orders of ₹500 and above T&C</p>
            </div>

            {/* Offer 3 — Free shipping icon */}
            <div className="pdp-offer-item">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
              <p>Free Shipping on all orders over ₹1000</p>
            </div>
          </div>

          {/* Guaranteed Safe Checkout box */}
          <div className="pdp-checkout-box">
            <h3 className="pdp-checkout-title">Guaranteed Safe Checkout</h3>
            {/* Payment method icons */}
            <div className="pdp-payment-icons">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" alt="Amex" />
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      {/* 3 tabs — click karne pe activeTab state change hogi
          aur neeche wala content us tab ka dikhega */}
      <div className="pdp-tabs">
        <button
          // Agar activeTab === "details" toh "active" class lagao (green)
          className={`pdp-tab ${activeTab === "details" ? "active" : ""}`}
          onClick={() => setActiveTab("details")}
        >
          Product Details
        </button>
        <button
          className={`pdp-tab ${activeTab === "additional" ? "active" : ""}`}
          onClick={() => setActiveTab("additional")}
        >
          Additional Information
        </button>
        <button
          className={`pdp-tab ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Customer Reviews (01)
        </button>
      </div>

      {/* Tab content — activeTab ke hisaab se content render hoga */}
      <div className="pdp-tab-content">

        {/* Product Details tab content
            activeTab === "details" hone par hi render hoga */}
        {activeTab === "details" && (
          <div className="pdp-tab-panel">
            <p>Premium quality {product.name} — fresh and healthy. Shelf life 6 months.</p>
            <ul>
              <li>100% Natural & Fresh</li>
              <li>No artificial preservatives</li>
              <li>Hygienically packed</li>
              <li>Best quality guaranteed</li>
            </ul>
          </div>
        )}

        {/* Additional Information tab — table format mein */}
        {activeTab === "additional" && (
          <div className="pdp-tab-panel">
            <table className="pdp-info-table">
              <tbody>
                <tr><td>Weight</td><td>{product.weight}</td></tr>
                <tr><td>Shelf Life</td><td>6 Months</td></tr>
                <tr><td>Storage</td><td>Cool & Dry Place</td></tr>
                <tr><td>Origin</td><td>India</td></tr>
                <tr><td>Type</td><td>Original</td></tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Customer Reviews tab */}
        {activeTab === "reviews" && (
          <div className="pdp-tab-panel">
            <div className="pdp-review">
              {/* Star rating */}
              <div className="pdp-review-stars">★★★☆☆</div>
              <p className="pdp-review-author">Rahul Sharma</p>
              <p className="pdp-review-text">
                Good product, fresh quality. Delivered on time. Will order again!
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}