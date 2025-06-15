
import React, { useRef } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import WebsiteConverter from '@/components/WebsiteConverter';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

const Index = () => {
  const converterRef = useRef<HTMLDivElement>(null);

  const scrollToConverter = () => {
    converterRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero onGetStarted={scrollToConverter} />
      <div ref={converterRef}>
        <WebsiteConverter />
      </div>
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
