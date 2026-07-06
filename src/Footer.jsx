import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-col">
          <h4 className="footer-heading">About Company</h4>
          <div className="footer-call">
            <div className="footer-call-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div>
              <p className="footer-call-label">Have Question? Call Us 24/7</p>
              <p className="footer-call-number">+258 3692 2569</p>
            </div>
          </div>
          <p className="footer-hours">Monday - Friday: <strong>8:00am - 6:00pm</strong></p>
          <p className="footer-hours">Saturday: <strong>8:00am - 6:00pm</strong></p>
          <p className="footer-hours">Sunday: <strong>Service Close</strong></p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Our Stores</h4>
          <ul className="footer-links">
            <li><a href="#">Delivery Information</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
            <li><a href="#">Support Center</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Shop Categories</h4>
          <ul className="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Information</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Nest Stories</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Useful Links</h4>
          <ul className="footer-links">
            <li><a href="#">Cancellation &amp; Returns</a></li>
            <li><a href="#">Report Infringement</a></li>
            <li><a href="#">Payments</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-col footer-newsletter-col">
          <h4 className="footer-heading">Our Newsletter</h4>
          <p className="footer-newsletter-text">
            Subscribe to the mailing list to receive updates one the new arrivals and other discounts
          </p>
          <div className="footer-subscribe-box">
            <input type="email" placeholder="Your email address" className="footer-email-input" />
            <button className="footer-subscribe-btn">Subscribe</button>
          </div>
          <p className="footer-newsletter-note">I would like to receive news and special offer</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-social">
          <span>Follow Us:</span>
          <a href="#" className="footer-social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12a10 10 0 1 0-11.5 9.87v-7H8v-2.9h2.5V9.41c0-2.47 1.47-3.84 3.72-3.84 1.08 0 2.21.19 2.21.19v2.43h-1.24c-1.23 0-1.61.76-1.61 1.55v1.86H16.3l-.4 2.9h-2.16v7A10 10 0 0 0 22 12z"></path>
            </svg>
          </a>
          <a href="#" className="footer-social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 2.94 4.79c-.36.62-.57 1.34-.57 2.11 0 1.46.74 2.75 1.88 3.51-.69-.02-1.34-.21-1.91-.53v.03c0 2.05 1.46 3.76 3.4 4.15-.36.1-.74.15-1.13.15-.27 0-.54-.03-.8-.08.54 1.69 2.11 2.92 3.97 2.96A8.6 8.6 0 0 1 2 18.58 8.97 8.97 0 0 0 6.84 20c5.8 0 10.4-4.43 10.4-10.4l-.01-.47c.71-.51 1.33-1.15 1.82-1.88z"></path>
            </svg>
          </a>
          <a href="#" className="footer-social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.8 8s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.9C16 5 12 5 12 5h0s-4 0-7 .1c-.4 0-1.3.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.6C2 14.4 2.2 16 2.2 16s.2 1.4.8 2c.7.8 1.7.8 2.1.9 1.5.1 6.9.1 6.9.1s4 0 7-.1c.4 0 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.6c0-1.6-.2-3.2-.2-3.2zM10 14.6V8.9l5.4 2.9-5.4 2.8z"></path>
            </svg>
          </a>
          <a href="#" className="footer-social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.9-.5-2-1.1-2.9-2.4-.2-.4 0-.4.2-.6.2-.2.4-.5.5-.7.1-.2.1-.4 0-.5-.1-.2-.6-1.5-.9-2-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3 1 2.6 1.1 2.8.1.2 1.6 2.5 4 3.4 2 .8 2.4.6 2.8.6.5 0 1.6-.6 1.8-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.4c1.5.8 3.3 1.3 5.2 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"></path>
            </svg>
          </a>
          <a href="#" className="footer-social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.55.22.95.48 1.36.9.42.4.68.8.9 1.36.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.55-.48.95-.9 1.36-.4.42-.8.68-1.36.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.55-.22-.95-.48-1.36-.9-.42-.4-.68-.8-.9-1.36-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.55.48-.95.9-1.36.4-.42.8-.68 1.36-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.8.31-1.46.72-2.13 1.39-.67.67-1.08 1.34-1.39 2.13C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.46 1.39 2.13.67.67 1.34 1.08 2.13 1.39.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.8-.31 1.46-.72 2.13-1.39.67-.67 1.08-1.34 1.39-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.8-.72-1.46-1.39-2.13-.67-.67-1.34-1.08-2.13-1.39C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0z"></path>
              <path d="M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.41-10.84a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z"></path>
            </svg>
          </a>
        </div>

    
<div className="footer-payments">
  <span>Payment Accepts:</span>
  <img src="/visa.jpg" alt="Payment Methods" className="payment-logo-strip" />
</div>
</div>
    </footer>
  );
}

export default Footer;