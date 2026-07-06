import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Header";
import CategorySlider from './CategorySlider';
import FeaturesBar from './FeaturesBar';
import FeaturedGrocery from './FeaturedGrocery';
import ProductsWithDiscounts from './ProductsWithDiscounts';
import WeeklyBestSelling from "./WeeklyBestSelling";
import WeekendDiscount from "./WeekendDiscount";
import TopTrendingProducts from "./TopTrendingProducts";
import LatestBlogPosts from "./LatestBlogPosts";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import { useCart } from "./CartContext";

function HomePage() {
  const { isCartOpen, closeCart } = useCart();
  const heroSlides = ["/01.jpg", "/02.jpg", "/06.jpg"];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlideIndex, setPrevSlideIndex] = useState(null);
  const [sliding, setSliding] = useState(false);

  const goToSlide = (next) => {
    if (sliding) return;
    setPrevSlideIndex(currentSlide);
    setSliding(true);
    setCurrentSlide(next);
    setTimeout(() => {
      setPrevSlideIndex(null);
      setSliding(false);
    }, 600);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((currentSlide + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [currentSlide, sliding]);

  const prevSlide = () =>
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () =>
    goToSlide((currentSlide + 1) % heroSlides.length);

  return (
    <div className="app-wrapper">
      <Header />

      {/* Hero */}
      <div className="hero">
        {heroSlides.map((src, index) => {
          let cls = "hero-slide-img";
          if (index === currentSlide) cls += " slide-active";
          else if (index === prevSlideIndex) cls += " slide-exit";
          return <img key={index} src={src} alt={`Slide ${index + 1}`} className={cls} />;
        })}

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-eyebrow">Get up to 30% off on your first ₹150 purchase</p>
          <h1 className="hero-heading">Feed Your Family at the Best Price</h1>
          <p className="hero-text">
            We have prepared special discounts for you on grocery products. Don't miss these opportunities...
          </p>
          <div className="hero-cta">
            <button className="shop-now-btn">Shop Now <span>&#8594;</span></button>
            <p className="hero-price">from <span>₹80.99</span></p>
          </div>
        </div>

        <button className="hero-arrow hero-arrow-left" onClick={prevSlide}>‹</button>
        <button className="hero-arrow hero-arrow-right" onClick={nextSlide}>›</button>

        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <span
              key={index}
              className={`hero-dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>

      <CategorySlider />
      <FeaturesBar />
      <FeaturedGrocery />
      <ProductsWithDiscounts />
      <WeeklyBestSelling />
      <WeekendDiscount />
      <TopTrendingProducts />
      <LatestBlogPosts />
      <Footer />

      {/* ✅ CartDrawer ab sahi se kaam karega */}
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}

export default HomePage;