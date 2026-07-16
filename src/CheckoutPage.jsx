import { useState } from "react";
import { placeOrder } from "./api";
// useState — component ke andar changeable data store karne ke liye
// form fields, payment method, errors, order status — sab yahan store honge

import { Link, useNavigate } from "react-router-dom";
// Link — React Router ka navigation component
//        normal <a> tag ki jagah use karo — page reload nahi hoga
// useNavigate — JS se programmatically page change karne ke liye

import { useCart } from "./CartContext";
// CartContext se cart ka data lo:
// cartItems — cart mein jo products hain unka array
// cartTotal — sabka total price
// cartCount — total kitne items hain
// clearCart — order place hone ke baad cart khali karne ka function

import "./CheckoutPage.css";
// Checkout page ki styling

export default function CheckoutPage() {

  // ── Cart Data ──
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  // cartItems = [{ name, price, qty, img }, ...]  — products ki list
  // cartTotal = 450                               — sabka total amount
  // cartCount = 5                                 — total items count
  // clearCart = function                          — cart empty karne ke liye

  const navigate = useNavigate();
  // navigate — future mein kisi aur page pe redirect karne ke liye use hoga

  // ── Form State ──
  // Billing form ke saare fields ek object mein store hain
  // Shuru mein sab khali hai, sirf country "India" preset hai
  const [form, setForm] = useState({
    fullName: "",    // poora naam
    email: "",       // email address
    phone: "",       // phone number
    address1: "",    // ghar ka address
    address2: "",    // optional — flat/colony etc
    city: "",        // sheher
    state: "",       // rajya (dropdown se)
    pincode: "",     // 6 digit pincode
    country: "India" // fixed — user change nahi kar sakta
  });

  // ── Payment Method State ──
  // Kaunsa payment option select hai
  // "cod" = Cash on Delivery (default)
  // "upi" = UPI (GPay, PhonePe etc)
  // "card" = Credit/Debit Card
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // ── Errors State ──
  // Form validation ke errors store karne ke liye
  // jaise: { fullName: "Full name required", email: "Email required" }
  // Yeh red messages inputs ke neeche dikhte hain
  const [errors, setErrors] = useState({});

  // ── Order Placed State ──
  // false = checkout form dikhao (default)
  // true  = success page dikhao (order place hone ke baad)
  const [orderPlaced, setOrderPlaced] = useState(false);

  // ── API States ──
  const [isSubmitting, setIsSubmitting] = useState(false);
  // isSubmitting → true jab API call chal rahi ho (button disable + spinner)

  const [apiError, setApiError] = useState("");
  // apiError → agar order submit fail ho to error message yahan store hoga

  const [orderId, setOrderId] = useState(null);
  // orderId → Laravel se mila order ID, success page pe dikhayenge

  // ── handleChange ──
  // Har input field ka onChange handler — ek hi function sab ke liye
  const handleChange = (e) => {
    // e.target.name  = kaunsa field change hua (jaise "fullName")
    // e.target.value = user ne kya type kiya  (jaise "Rahul Sharma")

    setForm({ ...form, [e.target.name]: e.target.value });
    // ...form          — purani saari values waise hi rakho
    // [e.target.name]  — computed property — dynamically field update hoti hai
    // ek hi function se saare fields handle ho jaate hain

    setErrors({ ...errors, [e.target.name]: "" });
    // Jis field mein type karo, us field ka error message turant hatao
    // Taaki user type karte hi red message gayab ho jaye
  };

  // ── validate ──
  // Form submit se pehle check karo ki sab required fields filled hain
  const validate = () => {
    const newErrors = {};
    // Khali object — jo fields missing hain unke errors yahan store honge

    // .trim() — spaces hatata hai
    // Agar user sirf spaces type kare, woh bhi invalid maana jaayega
    if (!form.fullName.trim()) newErrors.fullName = "Full name required";
    if (!form.email.trim())    newErrors.email    = "Email required";
    if (!form.phone.trim())    newErrors.phone    = "Phone required";
    if (!form.address1.trim()) newErrors.address1 = "Address required";
    if (!form.city.trim())     newErrors.city     = "City required";
    if (!form.state.trim())    newErrors.state    = "State required";
    if (!form.pincode.trim())  newErrors.pincode  = "Pincode required";

    return newErrors;
    // Agar sab sahi hai → khali object {} return hoga
    // Agar koi field missing hai → { fieldName: "error message" } return hoga
  };

  // ── handlePlaceOrder ──
  // "Place Order" button click pe yeh function chalta hai
  // Ab yeh async hai kyunki Laravel API call karna hai
  const handlePlaceOrder = async () => {

    const newErrors = validate();
    // Pehle validate karo — saare fields check karo

    if (Object.keys(newErrors).length > 0) {
      // Object.keys() — object ki saari keys ka array deta hai
      // .length > 0   — agar koi bhi error hai
      setErrors(newErrors);
      // Red error messages UI pe dikhao
      return;
      // Function yahan rok do — order place mat karo
    }

    // Sab fields valid hain — ab Laravel ko order bhejo
    setIsSubmitting(true);
    setApiError("");
    // Loading state on, error clear karo

    // Order ka data taiyaar karo jo Laravel ko bhejna hai
    const orderPayload = {
      customer: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address1: form.address1,
        address2: form.address2,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        country: form.country,
      },
      items: cartItems.map((item) => ({
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.img || item.image || "",
      })),
      paymentMethod,
      subtotal: cartTotal,
      deliveryCharge,
      totalAmount,
    };

    try {
      // Laravel ko POST /api/orders bhejo
      const response = await placeOrder(orderPayload);
      // response = { success: true, order_id: 123, message: "..." }

      // Order save ho gaya!
      setOrderId(response?.order_id || null);
      // Laravel ne order ID diya toh store karo

      clearCart();
      // ✅ Cart khali karo — order place hone ke baad

      setOrderPlaced(true);
      // Success page dikhao
    } catch (error) {
      // API fail ho gayi — user ko batao
      setApiError(
        error.message || "Order submit nahi ho saka. Dobara try karein."
      );
      console.error("Order placement failed:", error);
    } finally {
      setIsSubmitting(false);
      // Loading state off — chahe success ho ya failure
    }
  };

  // ── Delivery Charge ──
  // Ternary operator — one-line if-else
  // 500 se zyada order → FREE delivery
  // 500 se kam order   → ₹40 delivery charge
  const deliveryCharge = cartTotal > 500 ? 0 : 40;

  // ── Total Amount ──
  // Subtotal + delivery charge = final amount
  const totalAmount = cartTotal + deliveryCharge;

  // ══════════════════════════════════════════
  // SUCCESS PAGE — Order place hone ke baad
  // ══════════════════════════════════════════
  // orderPlaced true hai toh checkout form ki jagah yeh page render hoga
  if (orderPlaced) {
    return (
      <div className="order-success-page">
        <div className="order-success-box">

          {/* Green checkmark icon */}
          <div className="order-success-icon">✓</div>

          {/* Laravel se aaya Order ID dikhao */}
          {orderId && (
            <p className="order-id-tag">Order ID: <strong>#{orderId}</strong></p>
          )}

          <h2>Order Placed Successfully!</h2>

          {/* form.fullName — user ne jo naam bhara tha */}
          <p>Thank you <strong>{form.fullName}</strong>! Your order has been placed.</p>

          <p className="order-success-sub">
            Confirmation will be sent to <strong>{form.email}</strong>
          </p>

          {/* Order ki summary */}
          <div className="order-success-details">

            <div className="order-success-row">
              <span>Items:</span>
              <span>{cartCount}</span>
              {/* cartCount — order se pehle kitne items the */}
            </div>

            <div className="order-success-row">
              <span>Total Paid:</span>
              <span>₹{totalAmount.toFixed(2)}</span>
              {/* toFixed(2) — 450 → "450.00" */}
            </div>

            <div className="order-success-row">
              <span>Payment:</span>
              <span>
                {/* Ternary chain — payment method ka readable naam */}
                {paymentMethod === "cod" ? "Cash on Delivery" :
                 paymentMethod === "upi" ? "UPI" : "Credit/Debit Card"}
              </span>
            </div>

            <div className="order-success-row">
              <span>Deliver to:</span>
              <span>{form.address1}, {form.city}</span>
            </div>

          </div>

          {/* Home pe wapas jaane ka button */}
          <Link to="/" className="order-home-btn">
            Continue Shopping
          </Link>

        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════
  // MAIN CHECKOUT PAGE
  // ══════════════════════════════════════════
  return (
    <div className="checkout-page">

      {/* Breadcrumb: Home > Checkout */}
      <div className="checkout-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Checkout</span>
      </div>

      <h1 className="checkout-title">Checkout</h1>

      {/* 2 Column Layout
          Left (bada)  — Billing form + Payment method
          Right (chota) — Order summary + Place order button */}
      <div className="checkout-layout">

        {/* ══ LEFT SIDE ══ */}
        <div className="checkout-left">

          {/* ── Billing Details Box ── */}
          <div className="checkout-box">
            <h2 className="checkout-box-title">Billing Details</h2>
            <div className="checkout-form">

              {/* Full Name */}
              <div className="form-group">
                <label>Full Name <span className="required">*</span></label>
                {/* * = required field indicator */}
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  // Controlled input — React state se value aati hai
                  // User type kare → onChange → state update → input update
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={errors.fullName ? "input-error" : ""}
                  // Error hai toh red border class lagao
                />
                {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
                {/* && operator — error hai tabhi message dikhao */}
              </div>

              {/* Email + Phone — 2 fields side by side */}
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address <span className="required">*</span></label>
                  <input
                    type="email"
                    // type="email" — browser ki built-in email validation milti hai
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={errors.email ? "input-error" : ""}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label>Phone Number <span className="required">*</span></label>
                  <input
                    type="tel"
                    // type="tel" — mobile pe number keyboard khulega
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone"
                    className={errors.phone ? "input-error" : ""}
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
              </div>

              {/* Address Line 1 — required */}
              <div className="form-group">
                <label>Address Line 1 <span className="required">*</span></label>
                <input
                  type="text"
                  name="address1"
                  value={form.address1}
                  onChange={handleChange}
                  placeholder="House no, Street name"
                  className={errors.address1 ? "input-error" : ""}
                />
                {errors.address1 && <span className="error-msg">{errors.address1}</span>}
              </div>

              {/* Address Line 2 — optional, koi validation nahi */}
              <div className="form-group">
                <label>Address Line 2</label>
                {/* No * mark — optional field hai */}
                <input
                  type="text"
                  name="address2"
                  value={form.address2}
                  onChange={handleChange}
                  placeholder="Apartment, Colony (optional)"
                />
              </div>

              {/* City + State — side by side */}
              <div className="form-row">
                <div className="form-group">
                  <label>City <span className="required">*</span></label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={errors.city ? "input-error" : ""}
                  />
                  {errors.city && <span className="error-msg">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State <span className="required">*</span></label>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    // Select bhi handleChange se connected hai
                    // select change karo → state update → UI update
                    className={errors.state ? "input-error" : ""}
                  >
                    <option value="">Select State</option>
                    <option>Uttar Pradesh</option>
                    <option>Delhi</option>
                    <option>Maharashtra</option>
                    <option>Karnataka</option>
                    <option>Tamil Nadu</option>
                    <option>Gujarat</option>
                    <option>Rajasthan</option>
                    <option>West Bengal</option>
                    <option>Bihar</option>
                    <option>Madhya Pradesh</option>
                    <option>Punjab</option>
                    <option>Haryana</option>
                    <option>Telangana</option>
                    <option>Andhra Pradesh</option>
                    <option>Kerala</option>
                  </select>
                  {errors.state && <span className="error-msg">{errors.state}</span>}
                </div>
              </div>

              {/* Pincode + Country — side by side */}
              <div className="form-row">
                <div className="form-group">
                  <label>Pincode <span className="required">*</span></label>
                  <input
                    type="text"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6 digit pincode"
                    className={errors.pincode ? "input-error" : ""}
                  />
                  {errors.pincode && <span className="error-msg">{errors.pincode}</span>}
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    disabled
                    // disabled — gray background, user edit nahi kar sakta
                    // country hamesha "India" rahegi
                  />
                </div>
              </div>

            </div>
          </div>

          {/* ── Payment Method Box ── */}
          <div className="checkout-box">
            <h2 className="checkout-box-title">Payment Method</h2>
            <div className="payment-methods">

              {/* Cash on Delivery
                  label se puri row clickable ho jaati hai (radio ke saath) */}
              <label className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
                {/* selected class — active option pe green border CSS se lagega */}
                <input
                  type="radio"
                  name="payment"
                  // Sabka name="payment" same hai — ek group banta hai
                  // Ek waqt sirf ek select ho sakta hai
                  value="cod"
                  checked={paymentMethod === "cod"}
                  // checked — React state se control hota hai
                  onChange={() => setPaymentMethod("cod")}
                  // Click karo → state update → checked change → UI update
                />
                <div className="payment-option-content">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                  <div>
                    <p className="payment-option-title">Cash on Delivery</p>
                    <p className="payment-option-desc">Pay when you receive</p>
                  </div>
                </div>
              </label>

              {/* UPI Payment */}
              <label className={`payment-option ${paymentMethod === "upi" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <div className="payment-option-content">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                    <line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                  <div>
                    <p className="payment-option-title">UPI Payment</p>
                    <p className="payment-option-desc">GPay, PhonePe, Paytm</p>
                  </div>
                </div>
              </label>

              {/* Credit/Debit Card */}
              <label className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <div className="payment-option-content">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                    <line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                  <div>
                    <p className="payment-option-title">Credit / Debit Card</p>
                    <p className="payment-option-desc">Visa, Mastercard, Rupay</p>
                  </div>
                </div>
              </label>

            </div>

            {/* UPI ID Input — sirf tab dikhega jab UPI select ho
                Short circuit rendering: condition && JSX */}
            {paymentMethod === "upi" && (
              <div className="upi-input-wrap">
                <label>Enter UPI ID</label>
                <input type="text" placeholder="yourname@upi" />
              </div>
            )}

            {/* Card Details — sirf tab dikhega jab Card select ho */}
            {paymentMethod === "card" && (
              <div className="card-input-wrap">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    // maxLength={19} — 16 digits + 3 spaces = 19 characters
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" maxLength={5} />
                    {/* maxLength={5} — MM/YY = 5 characters */}
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input type="text" placeholder="***" maxLength={3} />
                    {/* maxLength={3} — 3 digit security code */}
                  </div>
                </div>
                <div className="form-group">
                  <label>Name on Card</label>
                  <input type="text" placeholder="As printed on card" />
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ══ RIGHT SIDE — Order Summary ══ */}
        <div className="checkout-right">
          <div className="checkout-box order-summary-box">
            <h2 className="checkout-box-title">Order Summary</h2>

            {/* Ternary — cart khali hai ya nahi check karo */}
            {cartItems.length === 0 ? (
              <p className="checkout-empty">Cart is empty</p>
            ) : (
              <>
                {/* Products List */}
                <div className="order-items-list">
                  {cartItems.map((item, index) => (
                    <div className="order-item" key={index}>
                      <img
                        src={item.img || item.image}
                        // item.img || item.image — dono field names check karo
                        // alag components ne alag naam use kiye hain (img vs image)
                        alt={item.name}
                        className="order-item-img"
                      />
                      <div className="order-item-info">
                        <p className="order-item-name">{item.name}</p>
                        <p className="order-item-qty">Qty: {item.qty}</p>
                      </div>
                      <span className="order-item-price">
                        ₹{(item.price * item.qty).toFixed(2)}
                        {/* price × qty = item ka total
                            toFixed(2) — 2 decimal places */}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="order-totals">
                  <div className="order-total-row">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="order-total-row">
                    <span>Delivery</span>
                    <span className={deliveryCharge === 0 ? "free-delivery" : ""}>
                      {/* Agar free hai toh green "FREE" class lagao */}
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  {/* Free delivery message — sirf tab dikhega jab free ho */}
                  {deliveryCharge === 0 && (
                    <p className="free-delivery-msg">
                      🎉 Free delivery on orders above ₹500
                    </p>
                  )}
                  <div className="order-total-row grand-total">
                    <span>Total</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                    {/* totalAmount = cartTotal + deliveryCharge */}
                  </div>
                </div>

                {/* API Error Message — agar order submit fail ho */}
                {apiError && (
                  <p className="order-api-error">
                    ⚠️ {apiError}
                  </p>
                )}

                {/* Place Order Button */}
                <button
                  className="place-order-btn"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? "not-allowed" : "pointer" }}
                >
                  {isSubmitting ? (
                    // Submitting state — spinner dikhao
                    <>
                      Placing Order...
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "spin 1s linear infinite" }}>
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 2a10 10 0 0 1 10 10"/>
                      </svg>
                    </>
                  ) : (
                    // Normal state
                    <>
                      Place Order
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </>
                  )}
                </button>

                {/* Secure Checkout Badge */}
                <p className="checkout-safe">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  100% Secure Checkout
                </p>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}