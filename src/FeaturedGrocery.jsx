import { useEffect, useRef, useState } from 'react';
import './FeaturedGrocery.css';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';
import { useWishlist } from './WishlistContext';

const products = [
  { name: 'Real Juice Har Sip Mein Freshness', size: '500g Pack', price: 209, original: 36, discount: 25, img: '/anar.jpg' },
  { name: 'Bourbon Biscuits Tea Time Ka Perfect Partner', size: '500g Pack', price: 50, original: 36, discount: 25, img: '/brown1.jpg' },
  { name: 'Amul Masti Dahi Fresh & Healthy Dahi', size: '500g Pack', price: 250, original: 36, discount: 25, img: '/amul.jpg' },
  { name: 'Bingo Mad Angles Har Bite Mein Masti', size: '500g Pack', price: 19, original: 36, discount: 25, img: '/bingo.jpg' },
  { name: 'Maska Chaska Crackers Crunchy & Tasty Snacks', size: '500g Pack', price: 50, original: 36, discount: 25, img: '/maska.jpg' },
  { name: 'Baskin Robbins Every Scoop, Pure Joy', size: '500g Pack', price: 349, original: 36, discount: 25, img: '/br.jpg' },
  { name: 'Coconut Water Natures Pure Hydration', size: '500g Pack', price: 179, original: 36, discount: 25, img: '/coco.jpg' },
  { name: 'Milk Pure Goodness Every Day', size: '500g Pack', price: 19, original: 36, discount: 25, img: '/milk.jpg' },
  { name: 'Tang Instant Refreshment Anytime', size: '500g Pack', price: 109, original: 36, discount: 25, img: '/tang.jpg' },
  { name: 'Cake Freshly Baked Happiness', size: '500g Pack', price: 29, original: 36, discount: 25, img: '/cake.jpg' },
  { name: 'Melody Chocolatey Caramel Deligh', size: '500g Pack', price: 59, original: 36, discount: 25, img: '/melody.jpg' },
  { name: 'Muesli Healthy Start Every Morning', size: '500g Pack', price: 189, original: 36, discount: 25, img: '/muesli.jpg' },
];

const allProducts = [...products, ...products];

export default function FeaturedGrocery() {
  const { addToCart, getCartQty, updateCartQty } = useCart();
  // ✅ getCartQty — cart ki current qty product card pe dikhane ke liye
  // ✅ updateCartQty — card pe +/- dabane pe cart bhi update ho

  const { showToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Local quantities state — sirf tab use karo jab product cart mein nahi hai
  const [quantities, setQuantities] = useState({});
  const [addedItems, setAddedItems] = useState({});

  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const slidingRef = useRef(false);
  const timerRef = useRef(null);

  // Qty nikalo — agar cart mein hai toh cart ki qty, warna local qty
  const getQty = (index, name) => {
    const cartQty = getCartQty(name);
    // Agar cart mein product hai toh cart ki qty dikhao
    if (cartQty > 0) return cartQty;
    // Warna local state se qty lo (default 1)
    return quantities[index] || 1;
  };

  // Qty update karo
  const setQty = (index, name, updater) => {
    const cartQty = getCartQty(name);
    if (cartQty > 0) {
      // ✅ Agar product cart mein hai toh cart bhi update karo
      const newQty = typeof updater === 'function'
        ? updater(cartQty)
        : updater;
      updateCartQty(name, Math.max(1, newQty));
    } else {
      // Cart mein nahi hai toh sirf local state update karo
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
    // ✅ Toast notification dikhao
    showToast({
      message: `${product.name} cart mein add ho gaya!`,
      type: "success",
      img: product.img,
    });
  };

  const handleWishlist = (product) => {
    toggleWishlist(product);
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
    if (slidingRef.current) return;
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
    if (slidingRef.current) return;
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
    timerRef.current = setInterval(slideNext, 2500);
    return () => clearInterval(timerRef.current);
  }, []);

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
            <div className="fg-card" key={i}>
              <div className="fg-badge">
                <span>{p.discount}%</span>
                <span>Off</span>
              </div>
              <div className="fg-img-wrap">
                <img src={p.img} alt={p.name} />
                <div className="fg-hover-bar">
                  <button title="Wishlist" onClick={() => handleWishlist(p)}>
                    <svg width="20" height="20" viewBox="0 0 24 24"
                      fill={isInWishlist(p.name) ? "#ff4444" : "none"}
                      stroke={isInWishlist(p.name) ? "#ff4444" : "#fff"}
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                  <button title="Compare">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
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
              <p className="fg-size">{p.size}</p>
              <div className="fg-price-row">
                <span className="fg-price">₹{p.price}.00</span>
                <span className="fg-original">₹{p.original}.00</span>
              </div>
              <div className="fg-actions">
                <div className="fg-qty">
                  {/* ✅ Cart ki qty dikhao agar product cart mein hai */}
                  <span className="fg-qty-number">{getQty(i, p.name)}</span>
                  <div className="fg-qty-arrows-box">
                    <button className="fg-qty-btn" onClick={() => setQty(i, p.name, q => q - 1)}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                    <button className="fg-qty-btn" onClick={() => setQty(i, p.name, q => q + 1)}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="18 15 12 9 6 15"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  className={`fg-add-btn ${addedItems[i] ? 'added' : ''}`}
                  onClick={() => handleAddToCart(p, i)}
                >
                  {addedItems[i] ? (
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
          ))}
        </div>
      </div>
    </div>
  );
}