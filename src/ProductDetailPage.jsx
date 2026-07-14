import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./ToastContext";
import { fetchProducts, formatPrice } from "./api";
import "./ProductDetailPage.css";

export default function ProductDetailPage() {
  const { categoryName, productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await fetchProducts(categoryName);
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, [categoryName]);

  const product = products.find((p) => p.slug === productId);
  const displayName = categoryName
    ? categoryName.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    : categoryName;

  const renderStars = (rating) => {
    const rounded = Math.round(rating || 0);
    return '★★★★★'.slice(0, rounded) + '☆☆☆☆☆'.slice(0, 5 - rounded);
  };

  if (loading) {
    return <p style={{ padding: "60px", textAlign: "center" }}>Loading...</p>;
  }

  if (!product) {
    return (
      <div style={{ padding: "60px", textAlign: "center" }}>
        <h2>Product is not receive!</h2>
        <Link to="/">Go to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, qty);
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  const handleWishlist = () => {
    toggleWishlist({ ...product, img: product.image });
    showToast({
      message: isInWishlist(product.name)
        ? `${product.name} remove a cart !`
        : `${product.name} add to cart!`,
      type: isInWishlist(product.name) ? "remove" : "wishlist",
      img: product.image,
    });
  };

  const relatedProducts = products
    .filter((p) => p.slug !== productId)
    .slice(0, 5);

  return (
    <div className="pdp-section">
      <div className="pdp-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to={`/category-slider/${categoryName}`}>{displayName}</Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="pdp-main">
        <div className="pdp-img-col">
          <div className="pdp-main-img-wrap">
            <img src={product.image} alt={product.name} className="pdp-main-img" />
          </div>
          <div className="pdp-thumbs">
            {relatedProducts.map((rp) => (
              <div
                key={rp.id}
                className="pdp-thumb"
                onClick={() => navigate(`/product/${categoryName}/${rp.slug}`)}
              >
                <img src={rp.image} alt={rp.name} />
              </div>
            ))}
          </div>
        </div>

        <div className="pdp-info-col">
          <div className="pdp-top-row">
            <span className="pdp-category-tag">{displayName}</span>
            <div className="pdp-stars">
              {renderStars(product.rating).split('').map((s, i) => (
                <span key={i} className={s === '★' ? 'pdp-star filled' : 'pdp-star'}>{s}</span>
              ))}
              <span className="pdp-reviews">{product.review_count} Reviews</span>
            </div>
          </div>

          <h1 className="pdp-name">{product.name}</h1>
          <p className="pdp-desc">{product.description}</p>

          <div className="pdp-price-row">
            {/* ✅ formatPrice use kiya */}
            <span className="pdp-price-new">₹{formatPrice(product.price)}</span>
            <span className="pdp-price-old">₹{formatPrice(product.old_price)}</span>
            <span className="pdp-discount-badge">{product.discount}</span>
          </div>

          <div className="pdp-actions">
            <div className="pdp-qty-box">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{String(qty).padStart(2, '0')}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>

            <button className="pdp-add-btn" onClick={handleAddToCart}>
              Add To Cart
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </button>

            <button
              className={`pdp-wish-btn ${isInWishlist(product.name) ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"
                fill={isInWishlist(product.name) ? "#e53935" : "none"}
                stroke={isInWishlist(product.name) ? "#e53935" : "currentColor"}
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <div className="pdp-meta">
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">SKU:</span>
              <span className="pdp-meta-value">DM-{product.slug?.toUpperCase()}</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Categories:</span>
              <span className="pdp-meta-value pdp-meta-green">{displayName}, Grocery</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Brand:</span>
              <span className="pdp-meta-value pdp-meta-green">{product.brand}</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Status:</span>
              <span className="pdp-meta-value">{product.status}</span>
            </div>
            <div className="pdp-meta-row">
              <span className="pdp-meta-label">Weight:</span>
              <span className="pdp-meta-value">{product.weight}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pdp-tabs">
        <button
          className={`pdp-tab ${activeTab === "details" ? "active" : ""}`}
          onClick={() => setActiveTab("details")}
        >
          Product Details
        </button>
        <button
          className={`pdp-tab ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Customer Reviews ({String(product.review_count).padStart(2, '0')})
        </button>
      </div>

      <div className="pdp-tab-content">
        {activeTab === "details" && (
          <div className="pdp-tab-panel">
            <p>{product.description}</p>
            <ul>
              <li>100% Natural & Fresh</li>
              <li>No artificial preservatives</li>
              <li>Hygienically packed</li>
              <li>Best quality guaranteed</li>
            </ul>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="pdp-tab-panel">
            <div className="pdp-review">
              <div className="pdp-review-stars">{renderStars(product.rating)}</div>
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

