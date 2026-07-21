import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PrivacyPolicy } from './components/PrivacyPolicy';

function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    const handleAppNavigate = (e: CustomEvent<string>) => {
      setCurrentPath(e.detail || window.location.pathname);
    };
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('app-navigate', handleAppNavigate as EventListener);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('app-navigate', handleAppNavigate as EventListener);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const isPrivacyPage = currentPath === '/politica-de-privacidade' || currentPath.startsWith('/politica-de-privacidade');

  return (
    <div className="bg-navy-950 min-h-screen text-slate-200 selection:bg-gold-500 selection:text-white">
      <Header />
      <main>
        {isPrivacyPage ? (
          <PrivacyPolicy />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <Testimonials />
            <Contact />
            <FAQ />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;