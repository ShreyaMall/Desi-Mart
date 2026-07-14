import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useState, useMemo, useEffect } from "react";
import { categoryProductsData, categoryDisplayNames } from "./CategoryProductsData";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./ToastContext";
import "./CategoryPage.css";

const allCategoryList = Object.keys(categoryDisplayNames);

export default function CategoryPage() {
  const { categoryName } = useParams();
  // navigate add kiya — product detail page pe bhejne ke liye
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [quantities, setQuantities] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  const [appliedMin, setAppliedMin] = useState(0);
  const [appliedMax, setAppliedMax] = useState(500);
  const [checkedCategories, setCheckedCategories] = useState([categoryName]);
  const [checkedStatus, setCheckedStatus] = useState([]);
  const [checkedBrands, setCheckedBrands] = useState([]);

  // Sync category checked list when category URL parameter changes
  useEffect(() => {
    setCheckedCategories([categoryName]);
  }, [categoryName]);

  const displayName = categoryDisplayNames[categoryName] || categoryName;
  const activeCategories = checkedCategories.length > 0 ? checkedCategories : [categoryName];

  const rawProducts = useMemo(() => {
    let pool = [];
    activeCategories.forEach((cat) => {
      pool = pool.concat(categoryProductsData[cat] || []);
    });
    return pool;
  }, [activeCategories]);

  // Dynamically compute brands that exist in the active category products
  const brandList = useMemo(() => {
    const brands = new Set();
    const activeCats = checkedCategories.length > 0 ? checkedCategories : [categoryName];
    activeCats.forEach((cat) => {
      const items = categoryProductsData[cat] || [];
      items.forEach(p => {
        if (p.brand) brands.add(p.brand);
      });
    });
    return Array.from(brands);
  }, [checkedCategories, categoryName]);

  const filteredProducts = useMemo(() => {
    return rawProducts.filter((p) => {
      // Price filter
      if (p.price < appliedMin || p.price > appliedMax) return false;

      // Brand filter
      if (checkedBrands.length > 0 && !checkedBrands.includes(p.brand)) return false;

      // Status filter
      if (checkedStatus.length > 0) {
        const matchesStatus = checkedStatus.every((status) => {
          if (status === "In Stock") return p.status !== "Out of Stock";
          if (status === "On Sale") return !!p.discount || p.price < p.oldPrice;
          return true;
        });
        if (!matchesStatus) return false;
      }

      return true;
    });
  }, [rawProducts, appliedMin, appliedMax, checkedBrands, checkedStatus]);

  const getQty = (id) => quantities[id] || 1;

  const updateQty = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const handleAddToCart = (product) => {
    // img field add karo taaki CartDropdown me image dikhe
    addToCart({ ...product, img: product.image }, getQty(product.id));
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
    showToast({
      message: `${product.name} Add to cart Successfully!`,
      type: "success",
      img: product.image,
    });
  };

  const handleWishlist = (product) => {
    toggleWishlist({ ...product, img: product.image });
  };

  const toggleCategoryCheck = (slug) => {
    setCheckedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const toggleStatusCheck = (status) => {
    setCheckedStatus((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const toggleBrandCheck = (brand) => {
    setCheckedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const applyFilter = () => {
    setAppliedMin(Number(minPrice));
    setAppliedMax(Number(maxPrice));
  };

  const resetFilter = () => {
    setMinPrice(0);
    setMaxPrice(500);
    setAppliedMin(0);
    setAppliedMax(500);
    setCheckedCategories([categoryName]);
    setCheckedStatus([]);
    setCheckedBrands([]);
  };

  return (
    <div>
      <Header />
      <div className="catpage-section">

        {/* Breadcrumb */}
        <div className="catpage-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>{displayName}</span>
        </div>

        <div className="catpage-layout">

          {/* Sidebar */}
          <aside className="catpage-sidebar">
            <div className="catpage-filter-box">
              <h3 className="catpage-filter-title">Widget Price Filter</h3>
              <div className="catpage-price-inputs">
                <div className="catpage-price-field">
                  <label>Min price</label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </div>
                <div className="catpage-price-field">
                  <label>Max price</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="catpage-range-slider"
              />
              <div className="catpage-price-row">
                <span className="catpage-price-display">
                  Price: ₹{minPrice} — ₹{maxPrice}
                </span>
                <button className="catpage-filter-btn" onClick={applyFilter}>
                  Filter
                </button>
              </div>
            </div>

            <div className="catpage-filter-box">
              <h3 className="catpage-filter-title">Product Categories</h3>
              <div className="catpage-checkbox-list">
                {allCategoryList.map((slug) => (
                  <label key={slug} className="catpage-checkbox-item">
                    <input
                      type="checkbox"
                      checked={checkedCategories.includes(slug)}
                      onChange={() => toggleCategoryCheck(slug)}
                    />
                    {categoryDisplayNames[slug]}
                  </label>
                ))}
              </div>
            </div>

            <div className="catpage-filter-box">
              <h3 className="catpage-filter-title">Product Status</h3>
              <div className="catpage-checkbox-list">
                <label className="catpage-checkbox-item">
                  <input
                    type="checkbox"
                    checked={checkedStatus.includes("In Stock")}
                    onChange={() => toggleStatusCheck("In Stock")}
                  />
                  In Stock
                </label>
                <label className="catpage-checkbox-item">
                  <input
                    type="checkbox"
                    checked={checkedStatus.includes("On Sale")}
                    onChange={() => toggleStatusCheck("On Sale")}
                  />
                  On Sale
                </label>
              </div>
            </div>

            <div className="catpage-filter-box">
              <h3 className="catpage-filter-title">Select Brands</h3>
              <div className="catpage-checkbox-list">
                {brandList.map((brand) => (
                  <label key={brand} className="catpage-checkbox-item">
                    <input
                      type="checkbox"
                      checked={checkedBrands.includes(brand)}
                      onChange={() => toggleBrandCheck(brand)}
                    />
                    {brand}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="catpage-main">
            <h1 className="catpage-title">{displayName}</h1>
            <p className="catpage-count">
              Showing {filteredProducts.length} results
            </p>

            <div className="catpage-grid">
              {filteredProducts.map((product) => (
                <div
                  className="catpage-card"
                  key={product.id}
                  // Card pe click karne se product detail page pe navigate hoga
                  onClick={() => navigate(`/product/${product.category}/${product.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="catpage-img-wrap">
                    <span className="catpage-discount">{product.discount}</span>
                    <img src={product.image} alt={product.name} />
                    <div className="catpage-hover-actions">

                      {/* Wishlist button — e.stopPropagation() zaroori hai
                          warna card ka onClick bhi chal jayega */}
                      <button
                        className="catpage-icon-btn"
                        title="Wishlist"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWishlist(product);
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24"
                          fill={isInWishlist(product.name) ? "#ff4444" : "none"}
                          stroke={isInWishlist(product.name) ? "#ff4444" : "currentColor"}
                          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                      </button>

                      {/* Compare button */}
                      <button
                        className="catpage-icon-btn"
                        title="Compare"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="17 1 21 5 17 9"/>
                          <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                          <polyline points="7 23 3 19 7 15"/>
                          <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                        </svg>
                      </button>

                      {/* Quick View button */}
                      <button
                        className="catpage-icon-btn"
                        title="Quick View"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <h4 className="catpage-name">{product.name}</h4>
                  <p className="catpage-weight">{product.weight}</p>
                  <div className="catpage-price">
                    <span className="catpage-price-new">₹{product.price}.00</span>
                    <span className="catpage-price-old">₹{product.oldPrice}.00</span>
                  </div>

                  <div className="catpage-actions">
                    <div className="catpage-qty">
                      <span>{getQty(product.id)}</span>
                      <div className="catpage-qty-arrows">
                        {/* e.stopPropagation() — card click navigate na kare
                            sirf qty change ho */}
                        <button onClick={(e) => {
                          e.stopPropagation();
                          updateQty(product.id, -1);
                        }}>
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"/>
                          </svg>
                        </button>
                        <button onClick={(e) => {
                          e.stopPropagation();
                          updateQty(product.id, 1);
                        }}>
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="18 15 12 9 6 15"/>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Add to Cart button — e.stopPropagation() zaroori */}
                    <button
                      className={`catpage-add-btn ${addedItems[product.id] ? "added" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                    >
                      {addedItems[product.id] ? "Added" : "Add To Cart"}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}

              {filteredProducts.length === 0 && (
                <p className="catpage-empty">
                  Is filter ke saath koi product nahi mila.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}