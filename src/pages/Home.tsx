import React from 'react';
import Hero from '../components/Hero';
import Tours from '../components/Tours';
import Accommodation from '../components/Accommodation';

const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <Tours />
      <Accommodation />
    </main>
  );
};

export default Home;
