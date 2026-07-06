import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./HomePage";
import CategoryPage from "./CategoryPage";
import ProductDetailPage from "./ProductDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/category/:categoryName" element={<CategoryPage />} />
      <Route path="/category-slider/:categoryName" element={<CategoryPage />} />
      {/* ✅ Ye route add karo */}
      <Route path="/product/:categoryName/:productId" element={<ProductDetailPage />} />
    </Routes>
  );
}

export default App;