import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Companies from './components/Companies';
import FeaturesSection from './components/FeaturesSection';
import RedefiningSection from './components/RedefiningSection';
import TemplatesSection from './components/TemplatesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <Navbar />
        <Hero />
      </div>
      <Companies />
      <div className="content-wrapper" style={{ marginTop: '40px' }}>
        <FeaturesSection />
      </div>
      <div className="content-wrapper" style={{ marginTop: '40px' }}>
        <RedefiningSection />
      </div>
      <div className="content-wrapper gray-wrapper" style={{ marginTop: '40px', padding: '60px 40px' }}>
        <TemplatesSection />
        <div style={{ marginTop: '40px' }}>
          <TestimonialsSection />
        </div>
        <div style={{ marginTop: '60px' }}>
          <CTASection />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
