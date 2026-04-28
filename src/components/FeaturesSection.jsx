import React from 'react';
import { SiNotion, SiEvernote, SiWhatsapp, SiMessenger, SiInstagram } from 'react-icons/si';
import { BsMicrosoftTeams } from 'react-icons/bs';
import { FaTwitter } from 'react-icons/fa';
import './FeaturesSection.css';

const FeaturesSection = () => {
  return (
    <div className="features-section">
      <div className="features-grid">
        {/* Left Column */}
        <div className="feature-col left-col">
          <div className="feature-header">
            <h2>
              Deliver a high-<br/>
              quality <span className="highlight-yellow">customer<br/>experience</span>
              <button className="btn-arrow-down">
                ↘
              </button>
            </h2>
            <p className="feature-subtitle">
              Embrace AI chatbot technology in a GPT-4-supported communication tool to help your customers, empower your team, and reduce your workload.
            </p>
          </div>
          
          <div className="feature-card automate-card">
            <div className="automate-icons">
              <div className="icon-circle notion">
                <SiNotion color="#000000" style={{ width: '60%', height: '60%' }} />
              </div>
              <div className="icon-circle meet">
                <img src="https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v1/web-96dp/logo_meet_2020q4_color_2x_web_96dp.png" alt="Google Meet" style={{ width: '60%', height: '60%', objectFit: 'contain' }} />
              </div>
              <div className="icon-circle evernote">
                <SiEvernote color="#00a82d" style={{ width: '60%', height: '60%' }} />
              </div>
              <div className="icon-circle teams">
                <BsMicrosoftTeams color="#464eb8" style={{ width: '60%', height: '60%' }} />
              </div>
            </div>
            <div className="card-content">
              <h3>Automate your workflow with our integrations</h3>
              <p>Connect Rotar AI with your customer service, sales, marketing, and recruitment tools using our user-friendly API, webhooks, or Zapier integration.</p>
            </div>
          </div>
        </div>

        {/* Middle Column */}
        <div className="feature-col middle-col">
          <div className="feature-card chat-card">
            <div className="chat-mockup">
              <div className="chat-message right">
                <div className="avatar gray-avatar"></div>
                <span>James Kokolomel</span>
                <div className="bubble green-bubble">I've forgotten my password</div>
              </div>
              <div className="chat-message left">
                <div className="avatar rotar-avatar">R</div>
                <span>Rotar Robot</span>
                <div className="bubble white-bubble">
                  No worries, we've all been in a melancholy situation like that. To reset your password, go to the login page and click on Forgot Password? Then, enter the email address and follow it.
                </div>
              </div>
            </div>
            <div className="card-content">
              <h3>Boost conversations 96% with AI</h3>
              <p>Our AI-powered chatbots and automation tools are here to help.</p>
            </div>
          </div>

          <div className="feature-card centralize-card">
            <div className="card-content">
              <h3>Centralize Your Communication</h3>
              <p>Easily respond to chats from all of your channels in one overview.</p>
            </div>
            <div className="social-icons">
              <div className="social-icon whatsapp"><SiWhatsapp color="#25D366" /></div>
              <div className="social-icon messenger"><SiMessenger color="#00B2FF" /></div>
              <div className="social-icon center-logo">
                <div className="rotar-leaf-left"></div>
                <div className="rotar-leaf-right"></div>
              </div>
              <div className="social-icon instagram"><SiInstagram color="#E1306C" /></div>
              <div className="social-icon twitter"><FaTwitter color="#1DA1F2" /></div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="feature-col right-col">
          <div className="feature-card live-chat-card">
            <div className="card-content">
              <h3>Always accessible with our live chat.</h3>
              <p>Enhance Communication with Real-Time Live Chat.</p>
            </div>
            <div className="live-chat-mockup">
              <div className="mockup-line">
                 <div className="circle-skeleton"></div><div className="line-skeleton short"></div>
                 <div className="line-skeleton long mt"></div>
              </div>
              <div className="mockup-line">
                 <div className="circle-skeleton alt"></div><div className="line-skeleton short"></div>
                 <div className="line-skeleton long mt"></div>
              </div>
            </div>
          </div>

          <div className="feature-card insights-card">
            <div className="chart-container">
              <div className="donut-chart">
                <div className="donut-inner">
                  <h2>12,5%</h2>
                  <p>CONVERSATION<br/>EMPLOYEE</p>
                </div>
              </div>
            </div>
            <div className="card-content">
              <h3>Gain valuable insights from your audience</h3>
              <p>Statistics provide valuable insights into how customers interact with Rotar AI.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
