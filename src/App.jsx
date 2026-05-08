import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import Metrics from './sections/Metrics';
import Services from './sections/Services';
import Showcase from './sections/Showcase';
import Process from './sections/Process';
import CaseStudies from './sections/CaseStudies';
import AIAssistant from './sections/AIAssistant';
import Testimonials from './sections/Testimonials';
import Integrations from './sections/Integrations';
import Footer from './sections/Footer';
import Lenis from '@studio-freight/lenis';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Smooth Scrolling
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-background min-h-screen relative">
      {/* Global Spotlight Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{ 
          background: `radial-gradient(800px at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.07), transparent 80%)` 
        }}
      />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <Services />
        <Showcase />
        <Process />
        <CaseStudies />
        <AIAssistant />
        <Testimonials />
        <Integrations />
      </main>
      <Footer />
    </div>
  );
}

export default App;
