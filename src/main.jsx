import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ToastProvider } from "./ToastContext.jsx";
import { NotificationProvider } from "./NotificationContext.jsx";
import { CartProvider } from "./CartContext.jsx";
import { WishlistProvider } from "./WishlistContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <ToastProvider>
    <CartProvider>
      <WishlistProvider>
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </WishlistProvider>
    </CartProvider>
  </ToastProvider>
</BrowserRouter>
);