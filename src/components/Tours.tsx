import React from 'react';
import './Tours.css';

const destinations = [
  { id: 1, name: 'Istanbul', image: '/assets/istanbul.jpg', desc: 'The city where continents meet. Rich history, vibrant culture.' },
  { id: 2, name: 'Cappadocia', image: '/assets/hero.jpg', desc: 'Fairy chimneys, hot air balloons, and ancient cave cities.' },
  { id: 3, name: 'Bodrum', image: '/assets/bodrum.jpg', desc: 'Luxury coastal escapes along the turquoise Aegean sea.' },
  { id: 4, name: 'Trabzon & Rize', image: '/assets/trabzon.jpg', desc: 'Lush green mountains, historic monasteries, and tea gardens.' }
];

const Tours: React.FC = () => {
  return (
    <section id="tours" className="tours section-padding">
      <div className="container">
        <h2 className="section-title">Tailor Made Trips</h2>
        <p className="tours-subtitle">
          We design bespoke itineraries tailored specifically to your interests, pace, and preferences. 
          Discover Turkey's diverse landscapes and rich heritage with our expert guides.
        </p>

        <div className="tours-grid">
          {destinations.map(dest => (
            <div key={dest.id} className="tour-card">
              <div className="tour-image">
                <img src={dest.image} alt={dest.name} />
              </div>
              <div className="tour-content">
                <h3>{dest.name}</h3>
                <p>{dest.desc}</p>
                <a href="#contact" className="explore-link">Plan This Trip &rarr;</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tours;
