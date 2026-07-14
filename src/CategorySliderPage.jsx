import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./ToastContext";
import { fetchProducts, formatPrice } from "./api";
import "./CategoryPage.css";

export default function CategorySliderPage() {
  const { categoryName } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [addedItems, setAddedItems] = useState({});

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await fetchProducts(categoryName);
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, [categoryName]);

  const displayName = categoryName
    ? categoryName.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    : "Category";

  const getQty = (id) => quantities[id] || 1;
  const updateQty = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const handleAddToCart = (product) => {
    addToCart(product, getQty(product.id));
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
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

  if (loading) {
    return <p style={{ padding: "60px", textAlign: "center" }}>Loading...</p>;
  }

  return (
    <div className="catpage-section">
      <div className="catpage-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>{displayName}</span>
      </div>

      <h1 className="catpage-title">{displayName}</h1>
      <p className="catpage-count">Showing {products.length} results</p>

      <div className="catpage-grid">
        {products.map((product) => (
          <div className="catpage-card" key={product.id}>

            <div className="catpage-img-wrap">
              <span className="catpage-discount">{product.discount}</span>
              <img src={product.image} alt={product.name} />
              <div className="catpage-hover-actions">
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
                </button>
              </div>
            </div>

            <h4 className="catpage-name">{product.name}</h4>
            <p className="catpage-weight">{product.weight}</p>
            <div className="catpage-price">
              {/* ✅ formatPrice use kiya — ab double .00 nahi aayega */}
              <span className="catpage-price-new">₹{formatPrice(product.price)}</span>
              <span className="catpage-price-old">₹{formatPrice(product.old_price)}</span>
            </div>

            <div className="catpage-actions">
              <div className="catpage-qty">
                <span>{getQty(product.id)}</span>
                <div className="catpage-qty-arrows">
                  <button onClick={() => updateQty(product.id, -1)}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </button>
                  <button onClick={() => updateQty(product.id, 1)}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="18 15 12 9 6 15"/>
                    </svg>
                  </button>
                </div>
              </div>
              <button
                className={`catpage-add-btn ${addedItems[product.id] ? "added" : ""}`}
                onClick={() => handleAddToCart(product)}
              >
                {addedItems[product.id] ? "Added" : "Add To Cart"}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

