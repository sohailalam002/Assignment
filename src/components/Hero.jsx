import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-left">
        <h1 className="hero-title">
          Website Development <br />
          & Designing <span>for</span><br />
          <div className="highlight-wrapper">
            <span className="highlighted-text">Business Growth</span>
            <span className="black-circle"></span>
          </div>
        </h1>
        <p className="hero-subtitle">
          Embrace AI chatbot technology in a GPT-4-supported communication tool to help your customers, empower your team, and reduce your workload.
        </p>
        
        <div className="guide-card">
          <h3>Guide: The Rotar AI<br/>Tutorial Hand Book</h3>
          <p>Everything you need to know<br/>about the first steps in chatbots.</p>
        </div>
      </div>
      
      <div className="hero-right">
        <div className="lead-form-card">
          <h3>You can start with just one click.</h3>
          <form className="lead-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Name" />
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label>Email</label>
                <input type="email" placeholder="Email" />
              </div>
              <div className="form-group half">
                <label>Phone No</label>
                <input type="tel" placeholder="Phone No" />
              </div>
            </div>
            <div className="form-group">
              <label>Service</label>
              <select defaultValue="">
                <option value="" disabled>Service</option>
                <option value="web">Web Development</option>
                <option value="design">UI/UX Design</option>
              </select>
            </div>
            <div className="form-submit-wrapper">
              <button type="submit" className="btn-submit">Submit ↗</button>
            </div>
          </form>
        </div>
        
        <div className="stats-row">
          <div className="stats-card green-card">
            <h2>+ 500</h2>
            <p>Big companies use Rotar AI for their services</p>
          </div>
          <div className="stats-card black-card">
            <div className="stars">✦ ✦ ✦</div>
            <p>AI-driven<br/>customer service</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
