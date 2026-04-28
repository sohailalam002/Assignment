import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { BsArrowRightShort } from 'react-icons/bs';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  return (
    <div className="testimonials-section">
      
      {/* Top Row */}
      <div className="testimonials-top">
        <div className="test-top-left">
          <h2>What top-tier companies<br/>tell about our product</h2>
        </div>
        <div className="test-top-right">
          <p>Join the growing number of businesses and companies that have experienced the transformative impact of our chatbot services.</p>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="testimonials-bottom">
        
        {/* Left: Image Blob */}
        <div className="test-bot-left">
          <div className="blob-image-wrapper">
            <img src="/testimonial-user-final.png" alt="Mbida Messi" className="blob-image" />
            
            {/* Cutout shapes to create the organic blob effect */}
            <div className="cutout cutout-top-left"></div>
            <div className="cutout cutout-bottom-right"></div>
            
            <div className="image-overlay-text">
              <h4>Mbida Messi</h4>
              <p>Founder ERC Music Market Store</p>
            </div>
          </div>
        </div>

        {/* Right: Green Testimonial Bubble */}
        <div className="test-bot-right">
          <div className="green-bubble-wrapper">
            <div className="bubble-tab">
              <div className="client-badge">
                <div className="quote-icon-circle">
                  <FaQuoteLeft size={10} color="#fff" />
                </div>
                Client Testimonial
              </div>
            </div>
            <div className="bubble-body">
              <p className="testimonial-text">
                I was amazed by the level of assistance I received from the AI Chatbot provided by ROTAR AI. It quickly understood my questions and provided accurate and helpful responses.
              </p>
            </div>
          </div>
          
          <div className="testimonial-footer">
            <div className="pagination">1 / 4</div>
            <button className="btn-see-more">
              See more testimoni ↗
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default TestimonialsSection;
