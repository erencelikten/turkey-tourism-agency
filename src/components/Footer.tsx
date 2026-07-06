import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2>Argeus Travel <span>& Events</span></h2>
          <p>
            Crafting luxury travel experiences in Turkey since 1990.
          </p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#tours">Tailor Made Trips</a></li>
            <li><a href="#accommodation">Nujel'm Cappadocia</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@argeustravel.example.com</p>
          <p>Phone: +90 555 000 00 00</p>
          <p>Address: Istiklal Cad. No:1, Istanbul, Turkey</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Argeus Travel & Events. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
