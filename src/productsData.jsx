import "./productsData.css";
import { allProducts } from "./CategoryProductsData";

export const productTabs = ["Frozen Foods", "Diet Foods", "Healthy Foods", "Vitamin Items"];

export const productsByTab = {
  "Frozen Foods": allProducts.filter(p => p.category === "frozen-foods"),
  "Diet Foods": allProducts.filter(p => p.category === "diet-foods"),
  "Healthy Foods": allProducts.filter(p => p.category === "healthy-foods"),
  "Vitamin Items": allProducts.filter(p => p.category === "vitamin-items")
};