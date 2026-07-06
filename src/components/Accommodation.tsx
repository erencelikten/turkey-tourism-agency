import React from 'react';
import './Accommodation.css';

const Accommodation: React.FC = () => {
  return (
    <section id="accommodation" className="accommodation section-padding">
      <div className="container">
        <h2 className="section-title">Exclusive Accommodation</h2>
        <div className="acc-layout">
          <div className="acc-text">
            <h3>Nujel'm Cappadocia</h3>
            <p className="location">Mustafapaşa, Ürgüp</p>
            <p className="description">
              Experience the authentic soul of Cappadocia at Nujel'm, our exclusive partner hotel. 
              Nestled in the historic village of Mustafapaşa, this luxury stone boutique hotel offers 
              a perfect blend of traditional architecture and modern comfort.
            </p>
            <ul className="features">
              <li>✓ Traditional Stone Architecture</li>
              <li>✓ Deluxe & Superior Cave Rooms</li>
              <li>✓ Authentic Turkish Breakfast</li>
              <li>✓ Elegant Courtyard</li>
            </ul>
            <a href="#contact" className="btn btn-primary">Book Your Stay</a>
          </div>
          <div className="acc-images">
            <div className="img-wrapper main-img">
              <img src="/assets/nujelm_exterior.jpg" alt="Nujelm Exterior" />
            </div>
            <div className="img-wrapper sub-img">
              <img src="/assets/nujelm_room.jpg" alt="Nujelm Room" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accommodation;
