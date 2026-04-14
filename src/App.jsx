import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactGrid from './components/ImpactGrid';
import CuratedTalent from './components/CuratedTalent';
import MotionNarrative from './components/MotionNarrative';
import DataDriven from './components/DataDriven';
import CareerAmplified from './components/CareerAmplified';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <ImpactGrid />
        <CuratedTalent />
        <MotionNarrative />
        <DataDriven />
        <CareerAmplified />
      </main>
      <Footer />
    </div>
  );
}

export default App;
