import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { BRAND_CONFIG, type CircuitItem } from '../../config/brandConfig';
import { GarudaMonogram } from '../showcase/components/GarudaMonogram';
import { CharterConciergeDrawer } from '../showcase/components/CharterConciergeDrawer';
import { downloadBrandVCard } from '../showcase/utils/vcardHelper';
import { Coach3DModel } from './Coach3DModel';
import { LaunchHudOverlay } from './LaunchHudOverlay';
import { ArrowUpRight, UserPlus, Shield } from 'lucide-react';

interface LaunchShowcaseProps {
  onOpenCrewLogin: () => void;
  loggedInRole?: 'driver' | 'admin' | null;
  onNavigateToConsole?: (role: 'driver' | 'admin') => void;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const LaunchShowcase: React.FC<LaunchShowcaseProps> = ({
  onOpenCrewLogin,
  loggedInRole,
  onNavigateToConsole,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [selectedCircuit, setSelectedCircuit] = useState<CircuitItem | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const raw = -rect.top / totalScrollable;
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToChapter = (chapterIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const chapterTargets = [0.04, 0.28, 0.53, 0.74, 0.96];
    const targetP = chapterTargets[chapterIndex] ?? 0;
    const top = el.getBoundingClientRect().top + window.scrollY + totalScrollable * targetP;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleOpenConcierge = (circuit?: CircuitItem | null) => {
    setSelectedCircuit(circuit ?? null);
    setIsConciergeOpen(true);
  };

  // Studio background transitions subtly from Smoked Obsidian (#111110) in Ch 1-2 to Warm Limestone (#F4F1EA) in Ch 3-5
  const isLightStage = scrollProgress >= 0.42;

  return (
    <div className="relative bg-[#111110] font-sans antialiased selection:bg-[#A68246]/25">
      {/* FIXED MINIMALIST TOP NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 border-b ${
          isLightStage
            ? 'bg-[#F4F1EA]/90 text-[#111110] border-[rgba(17,17,16,0.10)]'
            : 'bg-[#111110]/85 text-[#F9F7F2] border-[rgba(249,247,242,0.12)]'
        }`}
      >
        {loggedInRole && onNavigateToConsole && (
          <div className="bg-[#1B3B2B] text-[#F9F7F2] px-4 py-1 text-[11px] font-mono flex items-center justify-between">
            <span>
              Signed in as <strong className="capitalize">{loggedInRole}</strong>
            </span>
            <button
              onClick={() => onNavigateToConsole(loggedInRole)}
              className="underline font-semibold"
            >
              Open Console →
            </button>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-2">
          {/* Geometric Garuda Wing Crest + Wordmark */}
          <a href="#" className="flex items-center space-x-2.5 min-w-0">
            <GarudaMonogram
              size={30}
              className="w-7 h-7 sm:w-8 sm:h-8"
              color="#A68246"
              accentColor={isLightStage ? '#111110' : '#F9F7F2'}
            />
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-base sm:text-xl font-bold tracking-tight truncate">
                {lang === 'ta' ? BRAND_CONFIG.brandTitleTamil : BRAND_CONFIG.brandName}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#A68246] uppercase hidden sm:block">
                {BRAND_CONFIG.registrationNumber} • {BRAND_CONFIG.vehicleClass}
              </span>
            </div>
          </a>

          {/* Right Controls: EN | தமிழ் Toggle + Book Charter + Discreet Crew Login */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCrewLogin}
              className="hidden md:inline-flex items-center space-x-1 text-[11px] font-mono opacity-60 hover:opacity-100 transition px-2 py-1"
              title="Vinoth Travels Crew Login"
            >
              <Shield className="w-3 h-3" />
              <span>Crew Login</span>
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))}
              className={`h-8 px-2.5 rounded border text-xs font-mono transition flex items-center space-x-1 ${
                isLightStage
                  ? 'border-[rgba(17,17,16,0.2)] hover:border-[#A68246]'
                  : 'border-[rgba(249,247,242,0.22)] hover:border-[#A68246]'
              }`}
              aria-label="Toggle language between English and Tamil"
            >
              <span className={lang === 'en' ? 'font-bold text-[#A68246]' : 'opacity-55'}>EN</span>
              <span className="opacity-30">|</span>
              <span className={lang === 'ta' ? 'font-bold text-[#A68246]' : 'opacity-55'}>தமிழ்</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenConcierge(null)}
              className="h-8 sm:h-9 px-3 sm:px-4 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs tracking-wide transition"
            >
              {lang === 'ta' ? 'முன்பதிவு' : 'Book Charter'}
            </button>
          </div>
        </div>
      </header>

      {/* 550VH SCROLL-CHOREOGRAPHY TRACK */}
      <div ref={trackRef} className="min-h-[550vh] relative">
        <div
          className="sticky top-0 h-dvh w-full overflow-hidden transition-colors duration-700"
          style={{
            backgroundColor: isLightStage ? '#F4F1EA' : '#111110',
            touchAction: 'pan-y',
          }}
        >
          {/* FULL-BLEED 3D REACT THREE FIBER CANVAS */}
          <div
            className="absolute inset-0 z-10"
            style={{
              touchAction: scrollProgress >= 0.85 ? 'none' : 'pan-y',
              pointerEvents: scrollProgress >= 0.85 ? 'auto' : 'none',
            }}
          >
            <CanvasErrorBoundary
              fallback={
                <div className="w-full h-full flex items-center justify-center p-6">
                  <img
                    src="/images/coach-exterior.jpg"
                    alt={BRAND_CONFIG.brandName}
                    className="max-h-[60vh] rounded-lg border border-[#A68246]/40 object-cover"
                  />
                </div>
              }
            >
              <Canvas
                dpr={[1, 2]}
                shadows
                camera={{ fov: 38, near: 0.1, far: 100, position: [5.2, 1.45, 5.8] }}
                style={{ touchAction: scrollProgress >= 0.85 ? 'none' : 'pan-y' }}
              >
                <Coach3DModel scrollProgress={scrollProgress} />
              </Canvas>
            </CanvasErrorBoundary>
          </div>

          {/* FLOATING 5-CHAPTER EDITORIAL HUD OVERLAY */}
          <LaunchHudOverlay
            scrollProgress={scrollProgress}
            lang={lang}
            onOpenConcierge={handleOpenConcierge}
            onJumpToChapter={jumpToChapter}
            onOpenCrewLogin={onOpenCrewLogin}
          />
        </div>
      </div>

      {/* STICKY MOBILE BOTTOM ACTION BAR (< 768px) */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 border-t pb-safe md:hidden transition-colors duration-500 ${
          isLightStage
            ? 'bg-[#F4F1EA]/95 text-[#111110] border-[rgba(17,17,16,0.12)]'
            : 'bg-[#111110]/95 text-[#F9F7F2] border-[rgba(249,247,242,0.14)]'
        }`}
      >
        <div className="h-16 px-3 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={downloadBrandVCard}
            className={`flex-1 min-h-[48px] px-3 rounded border text-xs font-sans font-semibold flex items-center justify-center space-x-1.5 transition ${
              isLightStage
                ? 'border-[rgba(17,17,16,0.2)] bg-white text-[#111110]'
                : 'border-[rgba(249,247,242,0.22)] bg-[#1A1917] text-[#F9F7F2]'
            }`}
          >
            <UserPlus className="w-4 h-4 text-[#A68246] shrink-0" />
            <span>{lang === 'ta' ? 'எண் சேமிக்க' : 'Save Contact'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenConcierge(null)}
            className="flex-[1.3] min-h-[48px] px-4 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] text-xs font-sans font-bold flex items-center justify-center space-x-1.5 transition"
          >
            <span>{lang === 'ta' ? 'முன்பதிவு செய்ய' : 'Book Charter'}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* DISCREET DESKTOP FOOTER BAR (At bottom of 550vh track) */}
      <footer className="bg-[#111110] text-[#F9F7F2]/60 border-t border-[rgba(249,247,242,0.12)] py-4 px-6 hidden md:flex items-center justify-between text-xs font-mono">
        <span>
          © {BRAND_CONFIG.launchYear} {BRAND_CONFIG.brandName} • {BRAND_CONFIG.registrationNumber} • {BRAND_CONFIG.baseHubs}
        </span>
        <button
          type="button"
          onClick={onOpenCrewLogin}
          className="flex items-center space-x-1.5 hover:text-[#A68246] transition"
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Crew Login (/driver • /admin)</span>
        </button>
      </footer>

      {/* VIP CHARTER CONCIERGE DRAWER */}
      <CharterConciergeDrawer
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        lang={lang}
        preSelectedCircuit={selectedCircuit}
      />
    </div>
  );
};
