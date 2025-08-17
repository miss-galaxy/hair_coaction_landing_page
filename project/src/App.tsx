import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { CoreFeatures } from './components/CoreFeatures';
import { SolutionSection } from './components/SolutionSection';
import { TeamSection } from './components/TeamSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header/>
      <Hero />
      <ProblemSection />
      <CoreFeatures />
      <SolutionSection />
      <TeamSection />
      <Testimonials />
      <Footer />
    </div>
  );
}



export default App;