import './TopTrendingProducts.css';
function TopTrendingProducts() {
  const trendingProducts = [
    { name: "Pastine Mellin Filid", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/07.jpg" },
    { name: "Di Grano Tenero", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/15.jpg" },
    { name: "Mellin Grano Tenero", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/oats.jpg" },
    { name: "Grano Tenero", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/flax.jpg" },
    { name: "Jack Froot", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/jack.jpg" },
    { name: "Fresh Mango", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/mango.jpg" },
    { name: "Fresh Juice", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "/15.jpg" },
    { name: "Pastine Mellin", weight: "500g Pack", price: 36, oldPrice: 36, discount: "25% Off", image: "mellin.jpg" },
  ];

  return (
    <div className="trending-section">
      <h2 className="trending-title">Top Trending Products</h2>

      <div className="trending-box">
        <div className="trending-grid">
          {trendingProducts.map((product, index) => (
            <div className="trending-card" key={index}>
              <div className="trending-image-wrap">
                <span className="trending-discount">{product.discount}</span>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="trending-info">
                <h4 className="trending-name">{product.name}</h4>
                <p className="trending-weight">{product.weight}</p>
                <div className="trending-price">
                  <span className="trending-price-new">${product.price.toFixed(2)}</span>
                  <span className="trending-price-old">${product.oldPrice.toFixed(2)}</span>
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