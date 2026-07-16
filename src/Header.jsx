import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartDropdown from "./CartDropdown";
import WishlistDropdown from "./WishlistDropdown";
import NotificationDropdown from "./NotificationDropdown";

function Header() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  // searchQuery — search input ka current text

  // handleSearch — search submit karne par call hoga
  // Category page pe jaate hain with ?search param so backend filter kar sake
  const handleSearch = () => {
    const q = searchQuery.trim();
    if (!q) return; // Khali search mat karo
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const categories = [
    {
      name: "Breakfast & Dairy",
      slug: "breakfast-dairy",
      hasArrow: true,
      subcategories: ["Milk & Cream", "Butter & Margarine", "Cheese", "Eggs", "Yogurt"],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a7 7 0 0 1 7 7c0 4-3 7-7 10C9 16 5 13 5 9a7 7 0 0 1 7-7z"/>
          <path d="M12 6v3l2 2"/>
        </svg>
      ),
    },
    {
      name: "Meats & Seafood",
      slug: "meats-seafood",
      hasArrow: true,
      subcategories: ["Chicken", "Mutton", "Fish", "Prawns", "Sausages"],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 8c-1.5-1.5-4-1.5-6 0l-1 1-1-1c-2-1.5-4.5-1.5-6 0-2 2-2 5 0 7l7 7 7-7c2-2 2-5 0-7z"/>
        </svg>
      ),
    },
    {
      name: "Breads & Bakery",
      slug: "breads-bakery",
      hasArrow: false,
      subcategories: [],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11a9 9 0 0 1 18 0v1H3v-1z"/>
          <rect x="2" y="12" width="20" height="4" rx="1"/>
          <path d="M5 16v3h14v-3"/>
        </svg>
      ),
    },
    {
      name: "Chips & Snacks",
      slug: "chips-snacks",
      hasArrow: true,
      subcategories: ["Potato Chips", "Nachos", "Popcorn", "Nuts & Seeds"],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M3 12h18M3 18h18"/>
          <circle cx="7" cy="6" r="1.5" fill="currentColor"/>
          <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
          <circle cx="17" cy="18" r="1.5" fill="currentColor"/>
        </svg>
      ),
    },
    {
      name: "Medical Healthcare",
      slug: "medical-healthcare",
      hasArrow: false,
      subcategories: [],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <path d="M12 8v8M8 12h8"/>
        </svg>
      ),
    },
    {
      name: "Biscuits & Snacks",
      slug: "biscuits-snacks",
      hasArrow: true,
      subcategories: ["Cookies", "Crackers", "Wafers", "Digestive"],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9"/>
          <circle cx="9" cy="10" r="1" fill="currentColor"/>
          <circle cx="14" cy="10" r="1" fill="currentColor"/>
          <circle cx="11" cy="14" r="1" fill="currentColor"/>
        </svg>
      ),
    },
    {
      name: "Frozen Foods",
      slug: "frozen-foods",
      hasArrow: false,
      subcategories: [],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/>
          <circle cx="12" cy="12" r="2"/>
        </svg>
      ),
    },
    {
      name: "Grocery & Staples",
      slug: "grocery-staples",
      hasArrow: false,
      subcategories: [],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      ),
    },
    {
      name: "Other Items",
      slug: "other-items",
      hasArrow: false,
      subcategories: [],
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      ),
    },
  ];

  const handleCategoryClick = (index) => {
    setSelectedCategory(index);
    navigate(`/category/${categories[index].slug}`);
  };

  const handlePlusClick = (e, index) => {
    e.stopPropagation();
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="top-bar">
        <ul className="top-bar-links-left">
          <li><a href="#">About Us</a></li>
          <li><a href="#">My Account</a></li>
          <li><a href="#">Wishlist</a></li>
        </ul>
        <p className="top-bar-text">We deliver to your everyday from 7:00 to 22:00</p>
        <ul className="top-bar-links-right">
          <li>
            <select className="top-bar-select">
              <option>English</option>
              <option>Hindi</option>
            </select>
          </li>
          <li>
            <select className="top-bar-select">
              <option>IND</option>
              <option>INR</option>
            </select>
          </li>
          <li><a href="#">Track Order</a></li>
        </ul>
      </div>

      {/* Main header */}
      <div className="main-header">
        <div className="logo">
          <img src="/Desi.jpg" alt="Desi-Mart logo" className="logo-img" />
          <span className="logo-text">
            <span className="logo-bold">DESI</span>
            <span className="logo-green">MART</span>
          </span>
        </div>

        <div className="search-wrap">
          <div className="categories-dropdown-wrap">
            <button className="categories-btn">
              <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
              Categories
            </button>
            <ul className="categories-menu">
              {categories.map((cat, index) => (
                <li key={index}>
                  <div
                    className={`categories-menu-item ${selectedCategory === index ? "selected" : ""}`}
                    onClick={() => handleCategoryClick(index)}
                  >
                    <div className={`cat-icon ${selectedCategory === index ? "cat-icon-selected" : ""}`}>
                      {cat.icon}
                    </div>
                    <span>{cat.name}</span>
                    {cat.hasArrow && (
                      <span
                        className={`categories-menu-plus ${expandedCategory === index ? "expanded" : ""}`}
                        onClick={(e) => handlePlusClick(e, index)}
                      >
                        {expandedCategory === index ? "−" : "+"}
                      </span>
                    )}
                  </div>
                  {expandedCategory === index && cat.subcategories.length > 0 && (
                    <ul className="subcategories-list">
                      {cat.subcategories.map((sub, subIndex) => (
                        <li key={subIndex} className="subcategory-item">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"/>
                          </svg>
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search for products, categories or brands"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              // Enter press karne par bhi search ho
              if (e.key === "Enter") handleSearch();
            }}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search
            <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </div>

        <div className="header-actions">
          <button className="action-btn">
            <svg className="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Account
          </button>
          <NotificationDropdown />
          <WishlistDropdown />
          <CartDropdown />
        </div>
      </div>

      {/* Nav bar */}
      <div className="nav-bar">
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">About</a>
          <div className="shop-mega-wrap">
            <a href="#" className="shop-link">Shop</a>
            <div className="shop-mega-menu">
              <div className="shop-mega-col">
                <h4 className="shop-mega-heading">Shop Layout</h4>
                <a href="#">Shop Grid Sidebar</a>
                <a href="#">Shop list Sidebar</a>
                <a href="#">Shop Top Filter Grid</a>
                <a href="#">Shop Top Filter List</a>
              </div>
              <div className="shop-mega-col">
                <h4 className="shop-mega-heading">Shop Details</h4>
                <a href="#">Shop Details</a>
                <a href="#">Shop Details V2</a>
                <a href="#">Shop Details V3</a>
                <a href="#">Shop Details V4</a>
              </div>
              <div className="shop-mega-col">
                <h4 className="shop-mega-heading">Product Feature</h4>
                <a href="#">Variable product</a>
                <a href="#">Affiliate product</a>
                <a href="#">Shop Compare</a>
              </div>
              <div className="shop-mega-col">
                <h4 className="shop-mega-heading">Shop Others</h4>
                <a href="#">Cart</a>
                <a href="#">Checkout</a>
                <a href="#">Track Order</a>
              </div>
              <div className="shop-mega-promo">
                <div className="shop-mega-promo-text">
                  <h4>Everyday Fresh &amp; Clean with Our Products</h4>
                  <button className="shop-mega-promo-btn">Read Details</button>
                </div>
                <img src="/05.jpg" alt="Fresh products" className="shop-mega-promo-img" />
              </div>
            </div>
          </div>
          <a href="#">Vendors</a>
          <a href="#">Pages</a>
          <a href="#">Blog</a>
          <a href="#" className="dashboard-link">
            Dashboard<span className="new-tag">New</span>
          </a>
          <a href="#">Contact</a>
        </nav>
        <div className="nav-right">
          <a href="#" className="trending-link">Trending Products</a>
          <div className="discount-badge">
            Get 30% Discount Now <span className="sale-tag">Sale</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;