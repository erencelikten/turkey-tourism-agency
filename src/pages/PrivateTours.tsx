import React from 'react';
import { Link } from 'react-router-dom';

const PrivateTours: React.FC = () => {
  return (
    <div className="page-container" style={{ paddingTop: '100px', minHeight: '60vh' }}>
      <div className="container">
        <h1>Private Türkiye Tours</h1>
        <p>Tailor-Made Private Tours in Turkey</p>
        <div className="tours-grid" style={{ marginTop: '2rem' }}>
          <div className="tour-card">
             <Link to="/tour/14-day-empires">
               <h3>14-Day Empires, Ruins & Azure Shores</h3>
             </Link>
             <p>Istanbul, Cappadocia, Aegean & Bodrum</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivateTours;
