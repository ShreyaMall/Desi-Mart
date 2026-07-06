import "./LatestBlogPosts.css";

function LatestBlogPosts() {
  const blogPosts = [
    {
      title: "Shion Fixation: Fueling Your Passion for All Things Stylish",
      date: "15 Sep, 2023",
      category: "Modern Fashion",
      image: "/read1.jpg",
    },
    {
      title: "Ashion Fixation: Fueling Your Passion for All Things Stylish",
      date: "15 Sep, 2023",
      category: "Modern Fashion",
      image: "/read2.jpg",
    },
    {
      title: "Fixation: Fueling Your Passion for All Things Stylish",
      date: "15 Sep, 2023",
      category: "Modern Fashion",
      image: "/read3.jpg",
    },
    {
      title: "Fashion Fixation: Fueling Your Passion for All Things Stylish",
      date: "15 Sep, 2023",
      category: "Modern Fashion",
      image: "/read4.jpg",
    },
  ];

  return (
    <div className="blog-section">
      <h2 className="blog-title">Latest Blog Post Insights</h2>

      <div className="blog-box">
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <div className="blog-card" key={index}>
              <div className="blog-image-wrap">
                <img src={post.image} alt={post.title} />
              </div>

              <div className="blog-meta">
                <span className="blog-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  {post.date}
                </span>
                <span className="blog-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                  </svg>
                  {post.category}
                </span>
              </div>

              <h3 className="blog-card-title">{post.title}</h3>

              <a href="#" className="blog-read-btn">
                <span className="blog-read-icon">+</span>
                Read Details
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LatestBlogPosts;