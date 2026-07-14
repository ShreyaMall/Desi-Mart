import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductsWithDiscounts.css';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';
import { fetchProductsBySection, formatPrice } from './api';

function getTime() {
  const now = new Date();
  const d = now.getDate().toString().padStart(2, '0');
  const m = (now.getMonth() + 1).toString().padStart(2, '0');
  const y = now.getFullYear();
  const h = now.getHours().toString().padStart(2, '0');
  const min = now.getMinutes().toString().padStart(2, '0');
  const s = now.getSeconds().toString().padStart(2, '0');
  return `${d}/${m}/${y} ${h}:${min}:${s}`;
}

function ProductCard({ product }) {
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.image,
    });
  };

  return (
    <div
      className="pwd-product-card"
      onClick={() => navigate(`/category/${product.category}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="pwd-product-img-block">
        <div className="pwd-badge">
          <span>{product.discount}</span>
        </div>
        <img src={product.image} alt={product.name} className="pwd-product-img" />
      </div>

      <div className="pwd-product-right">
        <p className="pwd-product-name">{product.name}</p>
        <p className="pwd-product-size">{product.weight}</p>

        <div className="pwd-price-row">
          <span className="pwd-price">₹{formatPrice(product.price)}</span>
          <span className="pwd-original">₹{formatPrice(product.old_price)}</span>
        </div>

        <div className="pwd-actions" onClick={(e) => e.stopPropagation()}>
          <div className="pwd-qty">
            <span className="pwd-qty-number">{qty}</span>
            <div className="pwd-qty-arrows-box">
              <button
                className="pwd-qty-btn"
                onClick={(e) => { e.stopPropagation(); setQty(q => q - 1 < 1 ? 1 : q - 1); }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <button
                className="pwd-qty-btn"
                onClick={(e) => { e.stopPropagation(); setQty(q => q + 1); }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15"/>
                </svg>
              </button>
            </div>
          </div>

          <button
            className={`pwd-add-btn ${added ? 'added' : ''}`}
            onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}
          >
            {added ? (
              <>
                Added
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </>
            ) : (
              <>
                Add
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductsWithDiscounts() {
  const navigate = useNavigate();
  const [time, setTime] = useState(getTime());
  const [featuredItems, setFeaturedItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [featured, discounted] = await Promise.all([
        fetchProductsBySection('pwd-f'),
        fetchProductsBySection('pwd-p'),
      ]);
      setFeaturedItems(featured);
      setProducts(discounted);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;

  return (
    <div className="pwd-section">
      <div className="pwd-header">
        <h2 className="pwd-title">Products With Discounts</h2>
        <span className="pwd-time">{time}</span>
      </div>

      <div className="pwd-outer-box">
        <div className="pwd-grid">
          <div className="pwd-featured-col">
            {featuredItems.map(item => (
              <div
                key={item.id}
                className="pwd-featured-card"
                onClick={() => navigate(`/category/${item.category}`)}
                style={{ cursor: 'pointer' }}
              >
                <img src={item.image} alt={item.name} className="pwd-featured-img" />
                <div className="pwd-featured-overlay">
                  <p className="pwd-featured-name">{item.name}</p>
                  <p className="pwd-featured-only">Only</p>
                  <p className="pwd-featured-price">₹{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pwd-products-grid">
            {products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}