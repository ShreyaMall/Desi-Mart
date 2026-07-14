import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./HomePage";
import CategoryPage from "./CategoryPage";
import ProductDetailPage from "./ProductDetailPage";
import CategorySliderPage from "./CategorySliderPage";
import CheckoutPage from "./CheckoutPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/category/:categoryName" element={<CategoryPage />} />
      <Route path="/category-slider/:categoryName" element={<CategoryPage />} />
      {/* Ye route add karo */}
      <Route path="/product/:categoryName/:productId" element={<ProductDetailPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}

export default App;