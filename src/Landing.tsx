import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PainSection } from './components/PainSection';
import { SolutionSection } from './components/SolutionSection';
import { ProcessSection } from './components/ProcessSection';
import { TrustSection } from './components/TrustSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CookieBanner } from './components/CookieBanner';

export const Landing: React.FC = () => (
  <div className="min-h-screen bg-[#F5F5F5] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-white">
    <Navbar />
    <main>
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <ProcessSection />
      <TrustSection />
      <FaqSection />
      <ContactSection />
    </main>
    <Footer />
    <WhatsAppFloat />
    <CookieBanner />
  </div>
);
