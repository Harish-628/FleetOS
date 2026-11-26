import React, { useEffect, useState } from 'react';
import { GarudaMonogram } from './GarudaMonogram';
import { BRAND_CONFIG } from '../../../config/brandConfig';

interface LaunchRevealIntroProps {
  onComplete: () => void;
  lang?: 'en' | 'ta';
}

export const LaunchRevealIntro: React.FC<LaunchRevealIntroProps> = ({
  onComplete,
  lang = 'en',
}) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // 900ms reveal animation, then 300ms fade transition
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1100);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 1450);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      onClick={() => {
        setFadingOut(true);
        setTimeout(onComplete, 200);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111110] text-[#F9F7F2] cursor-pointer transition-opacity duration-300 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="banner"
      aria-label="Official Launch Unveiling"
    >
      {/* Subtle Background Radial Aura in Antique Brass */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(166,130,70,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative flex flex-col items-center text-center px-6 max-w-sm space-y-5 animate-editorial-reveal">
        {/* Animated Geometric Crest */}
        <div className="p-3">
          <GarudaMonogram size={90} animated={true} color="#A68246" accentColor="#F9F7F2" />
        </div>

        {/* Eyebrow Micro-Label */}
        <div className="flex items-center space-x-2 text-[10px] tracking-[0.25em] font-mono text-[#A68246] uppercase">
          <span className="w-6 h-[1px] bg-[#A68246]/40" />
          <span>{lang === 'ta' ? 'அதிகாரப்பூர்வ அறிமுகம்' : 'Official Launch'}</span>
          <span className="w-6 h-[1px] bg-[#A68246]/40" />
        </div>

        {/* Brand Headline */}
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F9F7F2] uppercase">
            {lang === 'ta' ? BRAND_CONFIG.brandTitleTamil : BRAND_CONFIG.brandName}
          </h1>
          <p className="text-xs text-[#F9F7F2]/70 mt-1.5 font-sans tracking-wide">
            {lang === 'ta'
              ? '23-சீட்டர் சொகுசு டூர் கோச் • நாமக்கல் & திருச்செங்கோடு'
              : '23-Seater Executive Tour Coach • Namakkal & Tiruchengode'}
          </p>
        </div>

        {/* Registration Code in Mono */}
        <div className="inline-block px-3 py-1 rounded border border-[#A68246]/30 bg-[#1A1917] text-[11px] font-mono tracking-widest text-[#A68246] tabular-nums">
          {BRAND_CONFIG.registrationNumber}
        </div>

        {/* Skip Prompt */}
        <div className="pt-2 text-[10px] text-[#F9F7F2]/40 font-mono tracking-wider uppercase">
          {lang === 'ta' ? 'தொடர திரையைத் தொடவும்' : 'Tap anywhere to enter'}
        </div>
      </div>
    </div>
  );
};
