import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import NewsEvents from './components/NewsEvents';

function App() {
  return (
    <div className="min-h-screen font-sans bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <ProductSection />
        <AboutSection />
        <NewsEvents />
        <ContactSection />
      </main>
      <Footer />
      <AiAssistant />
    </div>
  );
}

export default App;