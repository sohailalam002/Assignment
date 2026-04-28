import React from 'react';
import { BsTelephone } from 'react-icons/bs';
import './CTASection.css';

const CTASection = () => {
  return (
    <div className="cta-section">
      <div className="cta-banner">
        
        {/* Abstract Cutout Corner Covers */}
        <div className="cta-cutout cta-cutout-tr"></div>
        <div className="cta-cutout cta-cutout-br"></div>
        <div className="cta-cutout cta-cutout-bl"></div>

        {/* Content */}
        <div className="cta-content">
          <div className="cta-text-area">
            <h2>Take control of your productivity<br/>with a GPT-4 chatbot now</h2>
            <p>
              Transform your Customer Service with Rotar's AI and<br/>
              GPT-4 Powered Chatbot Solution. Try it free now.
            </p>
          </div>
          
          <div className="cta-buttons">
            <button className="btn-book-demo">
              Book a Demo ↗
            </button>
            <button className="btn-contact-us">
              Contact Us <BsTelephone className="icon-phone" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CTASection;
