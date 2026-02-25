import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NeuralBackground from './components/NeuralBackground';
import LoadingScreen from './components/LoadingScreen';

import Hero from './sections/Hero';
import Introduction from './sections/Introduction';
import TheoreticalFramework from './sections/TheoreticalFramework';
import Hypothesis from './sections/Hypothesis';
import LiteratureReview from './sections/LiteratureReview';
import Methodology from './sections/Methodology';
import DataVisualization from './sections/DataVisualization';
import Discussion from './sections/Discussion';
import Conclusion from './sections/Conclusion';
import InterventionModel from './sections/InterventionModel';
import References from './sections/References';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <NeuralBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <div className="section-divider" />
          <Introduction />
          <div className="section-divider" />
          <TheoreticalFramework />
          <div className="section-divider" />
          <Hypothesis />
          <div className="section-divider" />
          <LiteratureReview />
          <div className="section-divider" />
          <Methodology />
          <div className="section-divider" />
          <DataVisualization />
          <div className="section-divider" />
          <Discussion />
          <div className="section-divider" />
          <Conclusion />
          <div className="section-divider" />
          <InterventionModel />
          <div className="section-divider" />
          <References />
        </main>
        <Footer />
      </div>
    </>
  );
}
