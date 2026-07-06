import './FeaturesBar.css';

const features = [
  {
    title: 'Wide Assortment',
    sub: 'Orders  ₹50 or more',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    title: 'Easy Return Policy',
    sub: 'Orders  ₹50 or more',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9 14s1.5 2 3 2 3-2 3-2"/>
        <path d="M9 9h.01M15 9h.01"/>
      </svg>
    ),
  },
  {
    title: 'Best Prices & Offers',
    sub: 'Orders ₹50 or more',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 12h8M12 8v8"/>
      </svg>
    ),
  },
  {
    title: 'Support 24/7',
    sub: 'Orders  ₹50 or more',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    title: 'Best Prices & Offers',
    sub: 'Orders ₹50 or more',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a9c2f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 12h8M12 8v8"/>
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <div className="fb-section">
      {features.map((f, i) => (
        <div className="fb-card" key={i}>
          <div className="fb-icon">{f.icon}</div>
          <div className="fb-text">
            <p className="fb-title">{f.title}</p>
            <p className="fb-sub">{f.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}