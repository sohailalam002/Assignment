import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Rotar AI</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Demo</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Recources</h3>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Tool Library</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Legal</h3>
          <ul>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-about">
          <p>
            We are at the forefront of AI chatbot development, revolutionizing the way businesses engage with their customers.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="social-links">
          <a href="#" className="social-pill">Instagram</a>
          <a href="#" className="social-pill">LinkedIn</a>
          <a href="#" className="social-pill">Twitter</a>
          <a href="#" className="social-pill">Github</a>
        </div>
        <div className="copyright-pill">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="12" r="6" stroke="black" strokeWidth="2.5"/>
              <circle cx="16" cy="12" r="6" stroke="black" strokeWidth="2.5"/>
            </svg>
          </div>
          <span>Rotar AI. All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
