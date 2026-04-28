import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo"></div>
      <ul className="nav-links">
        <li><a href="#product">Product</a></li>
        <li><a href="#solutions">Solutions</a></li>
        <li><a href="#resources">Resources</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>
      <button className="btn-book-demo">Book a demo ↗</button>
    </nav>
  );
};

export default Navbar;
