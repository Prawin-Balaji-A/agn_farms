import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import AnimatedPlant from './components/AnimatedPlant';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Benefits from './components/Benefits';
import About from './components/About';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemSolution />
      <AnimatedPlant />
      <Services />
      <WhyChooseUs />
      <Benefits />
      <About />
      <Statistics />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </>
  );
}

export default App;
