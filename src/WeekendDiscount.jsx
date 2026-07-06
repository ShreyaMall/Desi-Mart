import './WeekendDiscount.css';

const items = [
  {
    id: 1,
    badge: 'Weekend Discount',
    title: 'Drink Fresh Corn Juice',
    subtitle: 'Good Taste',
    img: '/corn2.jpg',
  },
  {
    id: 2,
    badge: 'Weekend Discount',
    title: 'Organic Lemon Flavored',
    subtitle: 'Banana Chips',
    img: '/banana.jpg',
  },
  {
    id: 3,
    badge: 'Weekend Discount',
    title: 'Nozes Pecanera Brasil',
    subtitle: 'Chocolate Snacks',
    img: '/brasil.jpg',
  },
  {
    id: 4,
    badge: 'Weekend Discount',
    title: 'Mango Water Drinks',
    subtitle: 'Flavors Awesome',
    img: '/drinks.jpg',
  },
];

export default function WeekendDiscount() {
  return (
    <div className="wd-section">
      {items.map(item => (
        <div key={item.id} className="wd-card">
          <img src={item.img} alt={item.title} className="wd-bg-img" />
          <div className="wd-content">
            <span className="wd-badge">{item.badge}</span>
            <h3 className="wd-title">
              {item.title}
              <span className="wd-subtitle"> {item.subtitle}</span>
            </h3>
            <button className="wd-btn">
              <span className="wd-btn-icon">+</span>
              Shop Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}