import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Roadmap from './components/Roadmap';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black text-white selection:bg-orange-500/30">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Roadmap />
          <Community />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
