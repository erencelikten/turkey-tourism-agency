import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import PrivateTours from './pages/PrivateTours';
import SmallGroupTours from './pages/SmallGroupTours';
import SpecialInterestTours from './pages/SpecialInterestTours';
import Sustainability from './pages/Sustainability';
import TourDetails from './pages/TourDetails';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/private-tours" element={<PrivateTours />} />
          <Route path="/small-group-tours" element={<SmallGroupTours />} />
          <Route path="/special-interest-tours" element={<SpecialInterestTours />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/tour/:id" element={<TourDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
