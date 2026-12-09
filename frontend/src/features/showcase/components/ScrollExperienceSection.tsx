import React, { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

interface ScrollExperienceSectionProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

interface ChapterData {
  num: string;
  tagEn: string;
  tagTa: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  image: string;
  pill1En: string;
  pill1Ta: string;
  pill2En: string;
  pill2Ta: string;
}

const CHAPTERS: ChapterData[] = [
  {
    num: '01',
    tagEn: 'EXTERIOR PRESENCE',
    tagTa: 'வெளிப்புறத் தோற்றம்',
    titleEn: 'Built for the Western Ghats & Highways.',
    titleTa: 'மலைப்பாதை & நெடுஞ்சாலைக்கு ஏற்ற கம்பீரம்.',
    descEn:
      'Commanding road presence with tuned parabolic suspension that glides over mountain switchbacks from Munnar to Sabarimala without passenger fatigue.',
    descTa:
      'மூணார் முதல் சபரிமலை வரையிலான மலைப்பாதை வளைவுகளிலும் குலுங்காமல் சீராகச் செல்லும் உறுதியான சஸ்பென்ஷன் அமைப்பு.',
    image: '/images/coach-exterior.jpg',
    pill1En: 'TN 37 AW 6052',
    pill1Ta: 'TN 37 AW 6052',
    pill2En: 'All-South Permit',
    pill2Ta: 'தென்னிந்திய அனுமதி',
  },
  {
    num: '02',
    tagEn: 'EXECUTIVE CABIN',
    tagTa: 'உட்புற சொகுசு இருக்கைகள்',
    titleEn: '23 Push-Back Recliners. Zero Fatigue.',
    titleTa: '23 சாயும் புஷ்-பேக் இருக்கைகள். சோர்வில்லா பயணம்.',
    descEn:
      'Deep 135° recline, generous knee clearance, dual-zone 22°C air conditioning, and an unobstructed center aisle designed for multi-day family tours.',
    descTa:
      '135° சாயும் மென்மையான இருக்கைகள், குளிர்ந்த ஏசி மற்றும் பெரியவர்கள் எளிதாக நடக்க அகலமான நடைபாதை.',
    image: '/images/coach-interior.jpg',
    pill1En: '135° Push-Back',
    pill1Ta: '135° சாய்வு வசதி',
    pill2En: 'Dual-Zone 22°C AC',
    pill2Ta: 'சக்திவாய்ந்த ஏசி',
  },
  {
    num: '03',
    tagEn: 'LUGGAGE ARCHITECTURE',
    tagTa: 'தனி லக்கேஜ் அறைகள்',
    titleEn: '25+ Trolleys. 100% Clear Aisle.',
    titleTa: '25+ பெரிய பைகள். சுத்தமான நடைபாதை.',
    descEn:
      'Weather-sealed rear luggage hold plus full-span overhead parcel racks keep wedding boxes, irumudi, and suitcases completely out of the passenger walkway.',
    descTa:
      'திருமணப் பெட்டிகள் மற்றும் டிராலி பைகளை வைக்க விசாலமான பின்புற & மேல்புற அறைகள் — உள்ளே நடைபாதை எப்போதும் சுத்தமாக இருக்கும்.',
    image: '/images/coach-luggage.jpg',
    pill1En: 'Rear Hold + Roof',
    pill1Ta: 'பின்புற + மேல் அறை',
    pill2En: 'Zero Cabin Clutter',
    pill2Ta: 'தடங்கலற்ற வழி',
  },
];

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

export const ScrollExperienceSection: React.FC<ScrollExperienceSectionProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(0);
        return;
      }
      const scrolled = -rect.top;
      const next = clamp01(scrolled / totalScrollable);
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Determine active chapter (0, 1, or 2) and local progress within chapter
  const activeIndex = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;

  const jumpToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const targetFraction = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.92;
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: trackTop + totalScrollable * targetFraction,
      behavior: 'smooth',
    });
  };

  // Smooth parallax values driven by scroll progress
  const bgWatermarkShift = (progress - 0.5) * -120; // px horizontal drift
  const pillDriftLeft = Math.sin(progress * Math.PI * 2) * 14;
  const pillDriftRight = Math.cos(progress * Math.PI * 2) * 14;

  return (
    <section
      ref={trackRef}
      id="coach-experience"
      className="relative h-[260vh] sm:h-[300vh] bg-[#111110] text-[#F9F7F2] border-b border-[rgba(249,247,242,0.12)]"
    >
      {/* Sticky Locked Stage — Stays pinned while user scrolls */}
      <div className="sticky top-14 sm:top-16 h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4rem)] w-full overflow-hidden flex flex-col justify-between">
        {/* Top Antique Brass Scroll Progress Line */}
        <div className="w-full h-[2px] bg-[rgba(249,247,242,0.08)] relative z-20">
          <div
            className="h-full bg-[#A68246] transition-[width] duration-75 ease-out"
            style={{ width: `${Math.max(4, progress * 100)}%` }}
          />
        </div>

        {/* Giant Parallax Watermark Number / Plate Behind Stage */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <div
            className="font-serif text-[26vw] sm:text-[18vw] font-bold text-[#F9F7F2]/[0.03] whitespace-nowrap tracking-tighter will-change-transform"
            style={{
              transform: `translate3d(${bgWatermarkShift}px, 0, 0)`,
            }}
          >
            {CHAPTERS[activeIndex].num} • {BRAND_CONFIG.registrationNumber}
          </div>
        </div>

        {/* Main Stage Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-4 sm:py-8">
          {/* Chapter Selector Pills */}
          <div className="flex items-center justify-between gap-2 mb-4 sm:mb-8">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chap.num}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded text-[11px] font-mono transition flex items-center space-x-1.5 border ${
                      isActive
                        ? 'bg-[#A68246] text-[#111110] border-[#A68246] font-bold'
                        : 'bg-[#1A1917] text-[#F9F7F2]/60 border-[rgba(249,247,242,0.12)] hover:text-[#F9F7F2]'
                    }`}
                  >
                    <span>{chap.num}</span>
                    <span className="hidden sm:inline">
                      {lang === 'ta' ? chap.tagTa : chap.tagEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-[10px] sm:text-xs font-mono text-[#A68246] flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'ta' ? 'ஸ்க்ரோல் செய்து பார்க்க' : 'SCROLL STORY'}</span>
            </div>
          </div>

          {/* 2-Column Split Stage (Visual Frame + Editorial Copy) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
            {/* Visual Image Stack (Cross-fading + Scroll Scale/Parallax) */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative">
              <div className="relative aspect-[16/10] sm:aspect-[16/10] rounded-lg overflow-hidden border border-[rgba(166,130,70,0.45)] bg-[#1A1917] shadow-2xl">
                {CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeIndex;
                  // Subtle scale & vertical parallax per chapter
                  const scaleVal = isActive ? 1 + (0.04 - (progress % 0.34) * 0.1) : 1.06;
                  return (
                    <img
                      key={chap.num}
                      src={chap.image}
                      alt={lang === 'ta' ? chap.titleTa : chap.titleEn}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out will-change-transform ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                      style={{
                        transform: `scale(${scaleVal.toFixed(3)})`,
                      }}
                    />
                  );
                })}

                {/* Dark Bottom Scrim */}
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#111110]/90 via-transparent to-transparent pointer-events-none" />

                {/* Floating Scroll-Driven Spec Pills */}
                <div
                  className="absolute top-3 left-3 z-30 px-2.5 py-1 rounded bg-[#111110]/90 border border-[#A68246]/50 text-[10px] sm:text-xs font-mono text-[#A68246] font-bold will-change-transform"
                  style={{ transform: `translate3d(${pillDriftLeft.toFixed(1)}px, 0, 0)` }}
                >
                  {lang === 'ta' ? CHAPTERS[activeIndex].pill1Ta : CHAPTERS[activeIndex].pill1En}
                </div>

                <div
                  className="absolute bottom-3 right-3 z-30 px-2.5 py-1 rounded bg-[#1B3B2B]/95 border border-emerald-700/60 text-[10px] sm:text-xs font-mono text-emerald-200 font-semibold will-change-transform"
                  style={{ transform: `translate3d(${pillDriftRight.toFixed(1)}px, 0, 0)` }}
                >
                  {lang === 'ta' ? CHAPTERS[activeIndex].pill2Ta : CHAPTERS[activeIndex].pill2En}
                </div>
              </div>
            </div>

            {/* Editorial Narrative Panel (Animated Text Transition per Chapter) */}
            <div className="lg:col-span-5 order-2 lg:order-1 relative min-h-[190px] sm:min-h-[240px] flex items-center">
              {CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={chap.num}
                    className={`transition-all duration-500 ease-out space-y-3 sm:space-y-4 ${
                      isActive
                        ? 'opacity-100 translate-y-0 relative'
                        : 'opacity-0 translate-y-6 absolute inset-0 pointer-events-none'
                    }`}
                  >
                    <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-widest text-[#A68246] uppercase">
                      <span className="font-bold">{chap.num}</span>
                      <span className="w-5 h-[1px] bg-[#A68246]/50" />
                      <span>{lang === 'ta' ? chap.tagTa : chap.tagEn}</span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9F7F2] leading-[1.15]">
                      {lang === 'ta' ? chap.titleTa : chap.titleEn}
                    </h2>

                    <p className="text-xs sm:text-base text-[#F9F7F2]/80 font-sans leading-relaxed">
                      {lang === 'ta' ? chap.descTa : chap.descEn}
                    </p>

                    <div className="pt-1 flex items-center space-x-3">
                      <button
                        onClick={onOpenConcierge}
                        className="min-h-[44px] px-5 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs tracking-wide transition flex items-center space-x-2"
                      >
                        <span>{lang === 'ta' ? 'இந்த பஸ்ஸை முன்பதிவு செய்ய' : 'Reserve This Coach'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Scroll Hint */}
        <div className="relative z-20 px-4 py-3 border-t border-[rgba(249,247,242,0.08)] flex items-center justify-between text-[11px] font-mono text-[#F9F7F2]/55 max-w-7xl mx-auto w-full">
          <span>
            {activeIndex < 2
              ? lang === 'ta'
                ? 'அடுத்த பகுதியை பார்க்க கீழே ஸ்க்ரோல் செய்யவும்'
                : 'Keep scrolling to explore cabin & luggage'
              : lang === 'ta'
              ? 'அனைத்து சிறப்பம்சங்களையும் பார்த்துவிட்டீர்கள்'
              : 'Coach walkthrough complete — continue to blueprints'}
          </span>
          <ChevronDown className="w-4 h-4 text-[#A68246] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
