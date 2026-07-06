import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <div className="logo">
          <Link to="/">
            <h1>Argeus Travel <span>& Events</span></h1>
          </Link>
        </div>
        <nav className="nav-links">
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/private-tours">Private Tours</Link></li>
            <li><Link to="/small-group-tours">Guaranteed Departure</Link></li>
            <li><Link to="/special-interest-tours">Special Interest Tours</Link></li>
            <li><Link to="/sustainability">Sustainability</Link></li>
          </ul>
        </nav>
        <div className="nav-actions">
          <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
            Contact Us
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
