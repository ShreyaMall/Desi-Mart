import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProductsBySection, formatPrice } from './api';
import './TopTrendingProducts.css';

function TopTrendingProducts() {
  const navigate = useNavigate();
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchProductsBySection('tp');
      setTrendingProducts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;

  return (
    <div className="trending-section">
      <h2 className="trending-title">Top Trending Products</h2>

      <div className="trending-box">
        <div className="trending-grid">
          {trendingProducts.map((product) => (
            <div
              className="trending-card"
              key={product.id}
              onClick={() => navigate(`/product/${product.category}/${product.slug}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="trending-image-wrap">
                <span className="trending-discount">{product.discount}</span>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="trending-info">
                <h4 className="trending-name">{product.name}</h4>
                <p className="trending-weight">{product.weight}</p>
                <div className="trending-price">
                  {/* ✅ formatPrice use kiya */}
                  <span className="trending-price-new">₹{formatPrice(product.price)}</span>
                  <span className="trending-price-old">₹{formatPrice(product.old_price)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopTrendingProducts;