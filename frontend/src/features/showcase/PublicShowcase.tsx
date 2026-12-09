import React, { useState } from 'react';
import { LaunchRevealIntro } from './components/LaunchRevealIntro';
import { ShowcaseNavbar } from './components/ShowcaseNavbar';
import { ShowcaseHero } from './components/ShowcaseHero';
import { ScrollExperienceSection } from './components/ScrollExperienceSection';
import { CoachGallerySection } from './components/CoachGallerySection';
import { CoachBlueprintSection } from './components/CoachBlueprintSection';
import { SignatureCircuitsSection } from './components/SignatureCircuitsSection';
import { OwnerChauffeurSection } from './components/OwnerChauffeurSection';
import { TrustAndTestimonialsSection } from './components/TrustAndTestimonialsSection';
import { CharterConciergeDrawer } from './components/CharterConciergeDrawer';
import { MobileActionBar } from './components/MobileActionBar';
import { ShowcaseFooter } from './components/ShowcaseFooter';
import type { CircuitItem } from '../../config/brandConfig';

interface PublicShowcaseProps {
  onOpenCrewLogin: () => void;
  loggedInRole?: 'driver' | 'admin' | null;
  onNavigateToConsole?: (role: 'driver' | 'admin') => void;
}

export const PublicShowcase: React.FC<PublicShowcaseProps> = ({
  onOpenCrewLogin,
  loggedInRole,
  onNavigateToConsole,
}) => {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const [showReveal, setShowReveal] = useState<boolean>(() => {
    // Check if URL has ?launch=1 or if first visit in this browser session
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('launch') === '1') return true;
      const hasSeen = sessionStorage.getItem('garuda_reveal_seen');
      return !hasSeen;
    }
    return true;
  });

  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [selectedCircuit, setSelectedCircuit] = useState<CircuitItem | null>(null);

  const handleRevealComplete = () => {
    setShowReveal(false);
    sessionStorage.setItem('garuda_reveal_seen', '1');
  };

  const handleReplayReveal = () => {
    setShowReveal(true);
  };

  const handleSelectCircuit = (circuit: CircuitItem) => {
    setSelectedCircuit(circuit);
    setIsConciergeOpen(true);
  };

  const handleOpenGeneralConcierge = () => {
    setSelectedCircuit(null);
    setIsConciergeOpen(true);
  };

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#F9F7F2] text-[#111110] selection:bg-[#A68246]/20 font-sans antialiased">
      {/* 1. Grand Unveiling Reveal Animation (on QR scan or initial open) */}
      {showReveal && (
        <LaunchRevealIntro onComplete={handleRevealComplete} lang={lang} />
      )}

      {/* 2. Sticky Minimalist Editorial Navigation */}
      <ShowcaseNavbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))}
        onOpenConcierge={handleOpenGeneralConcierge}
        onReplayReveal={handleReplayReveal}
        loggedInRole={loggedInRole}
        onNavigateToConsole={onNavigateToConsole}
      />

      <main className="flex-1 flex flex-col">
        {/* 3. Hero Section (Smoked Obsidian #111110 with Featured Coach Photography) */}
        <ShowcaseHero
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />

        {/* 4. Sticky Scroll-Locked Storytelling Stage ("The Garuda Experience") */}
        <ScrollExperienceSection
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />

        {/* 4. Visual Coach Photo Gallery (Exterior, 23 Push-Back Cabin, Luggage Bay) */}
        <CoachGallerySection
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />

        {/* 5. The 23-Seater Coach & Luggage Blueprint Section (Warm Alabaster #F9F7F2) */}
        <CoachBlueprintSection
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />

        {/* 6. Curated South India Signature Circuits (Smoked Obsidian #111110) */}
        <SignatureCircuitsSection
          lang={lang}
          onSelectCircuit={handleSelectCircuit}
        />

        {/* 7. The Owner-Chauffeur Promise (Trust & Heritage Section) */}
        <OwnerChauffeurSection
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />

        {/* 8. 3-Step Booking Process & Verified Family Testimonials */}
        <TrustAndTestimonialsSection
          lang={lang}
          onOpenConcierge={handleOpenGeneralConcierge}
        />
      </main>

      {/* 7. Instant VIP Charter Concierge Slide-up Drawer / Modal */}
      <CharterConciergeDrawer
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        lang={lang}
        preSelectedCircuit={selectedCircuit}
      />

      {/* 8. Thumb-Zone Mobile Action Bar (< 768px) */}
      <MobileActionBar
        lang={lang}
        onOpenConcierge={handleOpenGeneralConcierge}
      />

      {/* 9. Refined Editorial Footer with discreet Crew Portal link */}
      <ShowcaseFooter
        lang={lang}
        onOpenCrewLogin={onOpenCrewLogin}
      />
    </div>
  );
};
