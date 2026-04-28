import React from 'react';
import { BsArrowRightShort } from 'react-icons/bs';
import './TemplatesSection.css';

const TemplatesSection = () => {
  return (
    <div className="templates-section">
      <div className="templates-grid">
        
        {/* Left Column */}
        <div className="templates-left">
          <h2>
            Use <span className="highlight-green">templates</span><br/>
            to get started<br/>
            your project
          </h2>
          
          <div className="category-pills">
            <button className="pill-btn">E- Commerce</button>
            <button className="pill-btn">Education</button>
            <button className="pill-btn">Health Care</button>
            <button className="pill-btn">Financial</button>
            <button className="pill-btn">HR</button>
            <button className="pill-btn">Tourism</button>
          </div>
        </div>

        {/* Right Column */}
        <div className="templates-right">
          
          {/* Card 1 */}
          <div className="template-card">
            <div className="card-mockup-area">
              <div className="mockup-shape">
                <div className="mockup-bubble white-bg">
                  Great Happy yo help find the right plan for you 🎯.<br/><br/>
                  What are you lookin to do with Rotar AI
                </div>
                <div className="mockup-bubble green-bg">
                  Get more customer on my website page
                </div>
              </div>
            </div>
            <div className="card-info">
              <h3>Chatbot for Marketing</h3>
              <p>Provide recommendations and process transactions in a chat.</p>
              <button className="btn-try-black">Try template for free ↗</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="template-card">
            <div className="card-mockup-area">
              <div className="mockup-shape">
                <div className="mockup-bubble white-bg">
                  You have qualified for the next round of interview, Alvarez! Please let me know your availability ✨
                </div>
                <div className="mockup-bubble green-bg">
                  Any time between 2 to 5 PM tomorrow
                </div>
              </div>
            </div>
            <div className="card-info">
              <h3>Chatbot for HR</h3>
              <p>Find talent and interact with candidates in an innovative way</p>
              <button className="btn-try-black">Try template for free ↗</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TemplatesSection;
