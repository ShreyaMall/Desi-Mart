import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./HomePage";
import CategoryPage from "./CategoryPage";
import ProductDetailPage from "./ProductDetailPage";
import CategorySliderPage from "./CategorySliderPage";
import CheckoutPage from "./CheckoutPage";
import SearchPage from "./SearchPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/category/:categoryName" element={<CategoryPage />} />
      <Route path="/category-slider/:categoryName" element={<CategoryPage />} />
      {/* Product Detail Page */}
      <Route path="/product/:categoryName/:productId" element={<ProductDetailPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      {/* Search Results Page */}
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  );
}

export default App;