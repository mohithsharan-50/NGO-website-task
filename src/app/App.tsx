import React from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { DonationSection } from './components/DonationSection';
import { ImpactSection } from './components/ImpactSection';
import { CampaignsSection } from './components/CampaignsSection';
import { VolunteerSection } from './components/VolunteerSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 scroll-smooth">
      <Navigation />
      
      <main>
        {/* Core Sections as requested in Figma Task description */}
        <HeroSection />
        <DonationSection />
        <ImpactSection />
        <CampaignsSection />
        <VolunteerSection />
        <TestimonialsSection />
        <BlogSection />
      </main>

      <Footer />
    </div>
  );
}
