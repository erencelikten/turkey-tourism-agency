import React from 'react';
import { useParams } from 'react-router-dom';

const TourDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="page-container" style={{ paddingTop: '100px', minHeight: '60vh' }}>
      <div className="container">
        <h1>Tour Details: {id}</h1>
        <p>14-Day Itinerary</p>
        <div className="itinerary" style={{ marginTop: '2rem' }}>
          <div className="day">
            <h3>Day 1: Arrival in Istanbul</h3>
            <p>Welcome to Türkiye! Transfer to your hotel.</p>
          </div>
          {/* Detailed itinerary placeholder */}
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
