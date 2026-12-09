import React from 'react';
import { GarudaMonogram } from './GarudaMonogram';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { Phone, Sparkles } from 'lucide-react';

interface ShowcaseNavbarProps {
  lang: 'en' | 'ta';
  onToggleLang: () => void;
  onOpenConcierge: () => void;
  onReplayReveal?: () => void;
  loggedInRole?: 'driver' | 'admin' | null;
  onNavigateToConsole?: (role: 'driver' | 'admin') => void;
}

export const ShowcaseNavbar: React.FC<ShowcaseNavbarProps> = ({
  lang,
  onToggleLang,
  onOpenConcierge,
  onReplayReveal,
  loggedInRole,
  onNavigateToConsole,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#111110]/95 border-b border-[rgba(249,247,242,0.12)] text-[#F9F7F2] transition-colors duration-150">
      {/* Optional Top Alert for Signed-in Staff */}
      {loggedInRole && onNavigateToConsole && (
        <div className="bg-[#1B3B2B] text-[#F9F7F2] px-4 py-1.5 text-xs font-mono flex items-center justify-between border-b border-[rgba(249,247,242,0.12)]">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              Signed in as <strong className="capitalize">{loggedInRole}</strong> ({BRAND_CONFIG.registrationNumber})
            </span>
          </div>
          <button
            onClick={() => onNavigateToConsole(loggedInRole)}
            className="underline hover:text-white font-semibold transition"
          >
            Launch {loggedInRole === 'driver' ? 'Cockpit' : 'Admin Portal'} →
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center space-x-2 sm:space-x-3 group min-w-0">
          <GarudaMonogram size={30} className="w-7 h-7 sm:w-8 sm:h-8" color="#A68246" accentColor="#F9F7F2" />
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-base sm:text-xl font-bold tracking-tight text-[#F9F7F2] group-hover:text-[#A68246] transition-colors truncate">
              {lang === 'ta' ? BRAND_CONFIG.brandTitleTamil : BRAND_CONFIG.brandName}
            </span>
            <span className="text-[10px] tracking-wider font-mono text-[#A68246] uppercase hidden sm:block">
              {lang === 'ta' ? BRAND_CONFIG.vehicleClassTamil : BRAND_CONFIG.vehicleClass}
            </span>
          </div>
        </a>

        {/* Desktop Anchor Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-sans font-medium tracking-wide text-[#F9F7F2]/80">
          <a
            href="#coach-gallery"
            className="hover:text-[#A68246] transition-colors py-1"
          >
            {lang === 'ta' ? 'பஸ் படங்கள்' : 'Gallery'}
          </a>
          <a
            href="#the-coach"
            className="hover:text-[#A68246] transition-colors py-1"
          >
            {lang === 'ta' ? 'சொகுசு வசதிகள்' : 'The Coach'}
          </a>
          <a
            href="#signature-circuits"
            className="hover:text-[#A68246] transition-colors py-1"
          >
            {lang === 'ta' ? 'முக்கிய வழித்தடங்கள்' : 'Signature Circuits'}
          </a>
          <a
            href="#chauffeur-standard"
            className="hover:text-[#A68246] transition-colors py-1"
          >
            {lang === 'ta' ? 'ஓட்டுனர் நம்பகத்தன்மை' : 'Chauffeur Standard'}
          </a>
          <a
            href="#contact"
            className="hover:text-[#A68246] transition-colors py-1"
          >
            {lang === 'ta' ? 'தொடர்புக்கு' : 'Contact'}
          </a>
        </nav>

        {/* Right Action Group */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Replay Reveal Trigger (Subtle) */}
          {onReplayReveal && (
            <button
              onClick={onReplayReveal}
              title={lang === 'ta' ? 'மீண்டும் அறிமுகத்தைக் காட்டு' : 'Replay Launch Reveal'}
              className="p-2 rounded border border-[rgba(249,247,242,0.12)] text-[#F9F7F2]/70 hover:text-[#A68246] hover:border-[#A68246]/40 transition hidden sm:flex items-center justify-center text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Bilingual Language Switcher */}
          <button
            onClick={onToggleLang}
            className="h-9 px-2.5 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#A68246] text-xs font-mono font-medium text-[#F9F7F2] transition flex items-center space-x-1 shrink-0"
            aria-label="Toggle language between English and Tamil"
          >
            <span className={lang === 'ta' ? 'font-bold text-[#A68246]' : 'text-[#F9F7F2]/60'}>தமிழ்</span>
            <span className="text-[#F9F7F2]/30">|</span>
            <span className={lang === 'en' ? 'font-bold text-[#A68246]' : 'text-[#F9F7F2]/60'}>EN</span>
          </button>

          {/* Direct Phone Call Button */}
          <a
            href={`tel:${BRAND_CONFIG.conciergePhone}`}
            className="h-8 px-2.5 rounded border border-[rgba(249,247,242,0.18)] hover:border-[#A68246] text-xs font-mono text-[#F9F7F2] hover:text-[#A68246] transition hidden lg:flex items-center space-x-1.5"
            title="Call Concierge"
          >
            <Phone className="w-3 h-3 text-[#A68246]" />
            <span className="tabular-nums">{BRAND_CONFIG.conciergePhoneDisplay}</span>
          </a>

          {/* Inquire Now Button */}
          <button
            onClick={onOpenConcierge}
            className="h-9 px-3 sm:px-3.5 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs tracking-wide transition active:scale-98 shadow-xs flex items-center space-x-1.5 shrink-0"
          >
            <span>{lang === 'ta' ? 'முன்பதிவு' : 'Inquire Now'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
