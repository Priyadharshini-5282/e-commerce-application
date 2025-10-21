import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ShopDesi</h3>
            <p>India's fastest growing ecommerce platform with millions of happy customers.</p>
            <div className="social-links">
              <a href="https://www.facebook.com" aria-label="Facebook">📘</a>
              <a href="https://www.twitter.com" aria-label="Twitter">🐦</a>
              <a href="https://www.instagram.com" aria-label="Instagram">📷</a>
              <a href="https://www.youtube.com" aria-label="YouTube">📺</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Shop Categories</h4>
            <ul>
              <li><Link to="/products?category=electronics">Electronics</Link></li>
              <li><Link to="/products?category=fashion">Fashion</Link></li>
              <li><Link to="/products?category=home">Home & Kitchen</Link></li>
              <li><Link to="/products?category=beauty">Beauty</Link></li>
              <li><Link to="/products?category=sports">Sports</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><Link to="/">Contact Us</Link></li>
              <li><Link to="/">FAQ</Link></li>
              <li><Link to="/">Track Order</Link></li>
              <li><Link to="/">Returns & Refunds</Link></li>
              <li><Link to="/">Shipping Info</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Policy Info</h4>
            <ul>
              <li><Link to="/">Privacy Policy</Link></li>
              <li><Link to="/">Terms of Sale</Link></li>
              <li><Link to="/">Terms of Use</Link></li>
              <li><Link to="/">Report Abuse</Link></li>
              <li><Link to="/">IP Policy</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Download App</h4>
            <div className="app-download">
              <button className="app-store">📱 App Store</button>
              <button className="play-store">🤖 Google Play</button>
            </div>
            <div className="payment-methods">
              <span>💳</span>
              <span>🏦</span>
              <span>📱</span>
              <span>💸</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 ShopDesi. All rights reserved.</p>
            <div className="footer-links">
              <Link to="/">Privacy</Link>
              <Link to="/">Terms</Link>
              <Link to="/">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;