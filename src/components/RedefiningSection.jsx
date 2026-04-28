import React from 'react';
import { FiEye } from 'react-icons/fi';
import { BsArrowRight } from 'react-icons/bs';
import './RedefiningSection.css';

const RedefiningSection = () => {
  return (
    <div className="redefining-section">
      <div className="redefining-grid">
        
        {/* Left Column */}
        <div className="redefining-col-left">
          <div className="intro-card-gray">
            <p>
              Throughout your customer's entire buying journey, Rotar AI allow you to delight them at every step of the way, from their first visit to the final purchase.
            </p>
            <button className="btn-get-started">Get Started ↗</button>
          </div>
          
          <div className="steps-container">
            <div className="step-item active-step">
              <h3>Engage</h3>
              <p>Reach out to visitors proactively using personalized chatbot greetings. Turn website visits into sales opportunities.</p>
            </div>
            <div className="step-item">
              <h3>Nurture</h3>
              <p>Lead customers to a sale through recommended purchases and tailored offerings.</p>
            </div>
            <div className="step-item">
              <h3>Qualify</h3>
              <p>Generate and qualify prospects automatically. Transfer high-intent leads to your sales reps in real time to shorten the sales cycle.</p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="redefining-col-right">
          <div className="redefining-header">
            <h2>
              <span className="highlight-green">Redefining</span> Conversations <br/>
              and <span className="highlight-green">Enhancing</span> User <br/>
              experience 
              <button className="btn-eye-arrow">
                <FiEye className="icon-eye" />
                <BsArrowRight className="icon-arrow" />
              </button>
            </h2>
          </div>

          <div className="devices-card">
            <div className="laptop-mockup">
              <div className="laptop-screen">
                <div className="laptop-camera"></div>
                <div className="laptop-display"></div>
                <div className="laptop-logo">MacBook</div>
              </div>
              <div className="laptop-base">
                <div className="laptop-indent"></div>
              </div>
            </div>

            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="phone-notch"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RedefiningSection;
