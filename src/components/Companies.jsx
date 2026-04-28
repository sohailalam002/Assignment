import React from 'react';
import './Companies.css';

const Companies = () => {
  return (
    <div className="companies-section">
      <div className="companies-container">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="company-logo">
            Company
          </div>
        ))}
      </div>
    </div>
  );
};

export default Companies;
