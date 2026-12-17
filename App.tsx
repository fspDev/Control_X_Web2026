import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import ScrollLogo from './components/ScrollLogo';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Clients from './components/Clients';
import Footer from './components/Footer';

const App: React.FC<{ skipIntro?: boolean }> = ({ skipIntro = false }) => {
  // A simple loading state to simulate a smooth entry
  const [loading, setLoading] = useState(!skipIntro);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-brand-dark flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
          <span className="text-white text-sm tracking-widest uppercase font-bold">Control-X</span>
        </div>
      </div>
    );
  }

  // La web anima siempre, aunque el equipo pida reducir movimiento (pedido del cliente)
  return (
    <MotionConfig reducedMotion="never">
      <div className="relative w-full overflow-x-hidden">
        <Navigation />

        <main>
          <Hero />
          <About />
          <Stats />
          <Portfolio />
          <Clients />
          <Services />
          <Contact />
        </main>

        <Footer />
        {/* Va al final para medir el inicio y el menú ya montados */}
        <ScrollLogo />
      </div>
    </MotionConfig>
  );
};

export default App;
