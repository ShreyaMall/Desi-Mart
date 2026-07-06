import { useState, useEffect } from 'react';
import './ProductsWithDiscounts.css';
import { useCart } from './CartContext';
import { useToast } from './ToastContext';

const featuredItems = [
  { id: 1, name: 'Alpro Organic Flavored Fresh Juice', price: 15.0, img: '/real1.jpg' },
  { id: 2, name: 'Alpro Organic Flavored Fresh Juice', price: 15.0, img: '/desi1.jpg' },
];

const products = [
  { id: 1, name: 'Maska Chaska Crackers Crunchy & Tasty Snacks', size: '500g Pack', price: 29, original: 36, discount: 25, img: '/maska.jpg' },
  { id: 2, name: 'Bourbon Biscuits Tea Time Ka Perfect Partner', size: '500g Pack', price: 50, original: 36, discount: 25, img: '/brown1.jpg' },
  { id: 3, name: 'Amul Masti Dahi Fresh & Healthy Dahi', size: '500g Pack', price: 19, original: 36, discount: 25, img: '/bingo.jpg' },
  { id: 4, name: 'Bingo Mad Angles Har Bite Mein Masti', size: '500g Pack', price: 90, original: 36, discount: 25, img: '/amul.jpg' },
];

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
      img: product.img,
    });
  };

  return (
    <div className="pwd-product-card">
      <div className="pwd-product-img-block">
        <div className="pwd-badge">
          <span>{product.discount}%</span>
          <span>Off</span>
        </div>
        <img src={product.img} alt={product.name} className="pwd-product-img" />
      </div>
      <div className="pwd-product-right">
        <p className="pwd-product-name">{product.name}</p>
        <p className="pwd-product-size">{product.size}</p>
        <div className="pwd-price-row">
          <span className="pwd-price">₹{product.price}.00</span>
          <span className="pwd-original">₹{product.original}.00</span>
        </div>
        <div className="pwd-actions">
          <div className="pwd-qty">
            <span className="pwd-qty-number">{qty}</span>
            <div className="pwd-qty-arrows-box">
              <button className="pwd-qty-btn" onClick={() => setQty(q => q - 1 < 1 ? 1 : q - 1)}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <button className="pwd-qty-btn" onClick={() => setQty(q => q + 1)}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15"/>
                </svg>
              </button>
            </div>
          </div>
          <button
            className={`pwd-add-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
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
  const [time, setTime] = useState(getTime());

  useEffect(() => {
    const t = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(t);
  }, []);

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
              <div key={item.id} className="pwd-featured-card">
                <img src={item.img} alt={item.name} className="pwd-featured-img" />
                <div className="pwd-featured-overlay">
                  <p className="pwd-featured-name">{item.name}</p>
                  <p className="pwd-featured-only">Only</p>
                  <p className="pwd-featured-price">₹{item.price.toFixed(2)}</p>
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