import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FeaturedGrocery.css';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';
import { useWishlist } from './WishlistContext';
import { fetchProductsBySection, formatPrice } from './api';

export default function FeaturedGrocery() {
  const navigate = useNavigate();
  const { addToCart, getCartQty, updateCartQty } = useCart();
  const { showToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [loading, setLoading] = useState(true);

  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const slidingRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchProductsBySection('fg');
      setProducts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const allProducts = [...products, ...products];

  const getQty = (index, name) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) return cartQty;
    return quantities[index] || 1;
  };

  const setQty = (index, name, updater) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) {
      const newQty = typeof updater === 'function' ? updater(cartQty) : updater;
      updateCartQty(name, Math.max(1, newQty));
    } else {
      setQuantities((prev) => ({
        ...prev,
        [index]: typeof updater === 'function'
          ? Math.max(1, updater(prev[index] || 1))
          : Math.max(1, updater),
      }));
    }
  };

  const handleAddToCart = (product, index) => {
    addToCart(product, getQty(index, product.name));
    setAddedItems((prev) => ({ ...prev, [index]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [index]: false }));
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

  const getCardWidth = () => {
    const track = trackRef.current;
    if (!track || !track.children[0]) return 0;
    return track.children[0].offsetWidth + 24;
  };

  const slideTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = 'transform 0.8s ease-in-out';
    track.style.transform = `translateX(-${index * getCardWidth()}px)`;
  };

  const slideNext = () => {
    if (slidingRef.current || products.length === 0) return;
    slidingRef.current = true;
    indexRef.current += 1;
    slideTo(indexRef.current);
    setTimeout(() => {
      if (indexRef.current >= products.length) {
        indexRef.current = 0;
        const track = trackRef.current;
        if (track) {
          track.style.transition = 'none';
          track.style.transform = `translateX(0px)`;
        }
      }
      slidingRef.current = false;
    }, 800);
  };

  const slidePrev = () => {
    if (slidingRef.current || products.length === 0) return;
    slidingRef.current = true;
    if (indexRef.current <= 0) {
      indexRef.current = products.length - 1;
      const track = trackRef.current;
      if (track) {
        track.style.transition = 'none';
        track.style.transform = `translateX(-${indexRef.current * getCardWidth()}px)`;
      }
      setTimeout(() => {
        indexRef.current -= 1;
        slideTo(indexRef.current);
        setTimeout(() => { slidingRef.current = false; }, 800);
      }, 50);
    } else {
      indexRef.current -= 1;
      slideTo(indexRef.current);
      setTimeout(() => { slidingRef.current = false; }, 800);
    }
  };

  useEffect(() => {
    if (products.length === 0) return;
    timerRef.current = setInterval(slideNext, 2500);
    return () => clearInterval(timerRef.current);
  }, [products]);

  if (loading) return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;

  return (
    <div className="fg-section">
      <div className="fg-header">
        <h2 className="fg-title">Featured Grocery</h2>
        <div className="fg-arrows">
          <button className="fg-arrow" onClick={slidePrev}>&#8249;</button>
          <button className="fg-arrow" onClick={slideNext}>&#8250;</button>
        </div>
      </div>

      <div className="fg-viewport">
        <div className="fg-track" ref={trackRef}>
          {allProducts.map((p, i) => (
            <div className="fg-card" key={i} onClick={() => navigate(`/product/${p.category}/${p.slug}`)} style={{ cursor: 'pointer' }}>
              <div className="fg-badge">
                <span>{p.discount}</span>
              </div>
              <div className="fg-img-wrap">
                <img src={p.image} alt={p.name} />
                <div className="fg-hover-bar">
  <button title="Wishlist" onClick={() => toggleWishlist(p)}>
    <svg width="20" height="20" viewBox="0 0 24 24"
      fill={isInWishlist(p.name) ? "#fff" : "none"}
      stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  </button>
  <button title="Compare">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 1l4 4-4 4"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <path d="M7 23l-4-4 4-4"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  </button>
  <button title="Quick View">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
                  </button>
                </div>
              </div>
              <p className="fg-name">{p.name}</p>
              <p className="fg-size">{p.weight}</p>
              <div className="fg-price-row">
                {/* ✅ formatPrice use kiya */}
                <span className="fg-price">₹{formatPrice(p.price)}</span>
                <span className="fg-original">₹{formatPrice(p.old_price)}</span>
              </div>
              <div className="fg-actions" onClick={(e) => e.stopPropagation()}>
                <div className="fg-qty">
                  <span className="fg-qty-number">{getQty(i, p.name)}</span>
                  <div className="fg-qty-arrows-box">
                    <button className="fg-qty-btn" onClick={(e) => { e.stopPropagation(); setQty(i, p.name, q => q - 1); }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                    <button className="fg-qty-btn" onClick={(e) => { e.stopPropagation(); setQty(i, p.name, q => q + 1); }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  className={`fg-add-btn ${addedItems[i] ? 'added' : ''}`}
                  onClick={(e) => { e.stopPropagation(); handleAddToCart(p, i); }}
                >
                  {addedItems[i] ? "Added" : "Add"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

