import React, { useState } from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { Coach3DCanvas } from './Coach3DCanvas';
import { ChevronLeft, ChevronRight, ArrowDown, Phone, MessageCircle } from 'lucide-react';

interface ShowcaseHeroProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

interface ExperienceWorld {
  num: string;
  tagEn: string;
  tagTa: string;
  titleEn: string;
  titleTa: string;
  italicEn: string;
  italicTa: string;
  descEn: string;
  descTa: string;
  notesEn: string;
  notesTa: string;
  bgGradient: string;
  swatchColor: string;
  accentHex: string;
  seatingEn: string;
  seatingTa: string;
  luggageEn: string;
  luggageTa: string;
  permitEn: string;
  permitTa: string;
}

const EXPERIENCE_WORLDS: ExperienceWorld[] = [
  {
    num: '01',
    tagEn: 'EXPERIENCE 01 — WESTERN GHATS',
    tagTa: 'அனுபவம் 01 — மலைப்பாதை சுற்றுலா',
    titleEn: 'Wild Munnar',
    titleTa: 'மூணார் மலைப்பயணம்',
    italicEn: 'Above the clouds, without compromise.',
    italicTa: 'மேகங்களுக்கு நடுவே சோர்வில்லா பயணம்.',
    descEn:
      'Misty tea-estate hairpins, cool morning switchbacks, and serene valley drives. Engineered with 23 deep push-back recliners and ghat-master precision.',
    descTa:
      'தேயிலைத் தோட்ட மலைப்பாதைகளில் குலுங்காத பயணம். 23 சாயும் புஷ்-பேக் இருக்கைகள் மற்றும் மலைப்பாதை அனுபவமிக்க உரிமையாளர் ஓட்டுநர்.',
    notesEn: '23 PUSH-BACK SEATS • DUAL-ZONE AC • GHAT PRECISION',
    notesTa: '23 புஷ்-பேக் இருக்கைகள் • குளிர்ந்த ஏசி • பாதுகாப்பான ஓட்டுநர்',
    bgGradient: 'radial-gradient(circle at 52% 45%, #1D5841 0%, #0D2B20 48%, #05130E 100%)',
    swatchColor: '#2E7D5B',
    accentHex: '#4ADE80',
    seatingEn: '23 Executive Push-Back',
    seatingTa: '23 புஷ்-பேக் இருக்கைகள்',
    luggageEn: 'Overhead + Rear Hold',
    luggageTa: 'மேல் + பின்புற அறை',
    permitEn: 'TN • KL • KA • AP',
    permitTa: 'தென்னிந்தியா முழுவதும்',
  },
  {
    num: '02',
    tagEn: 'EXPERIENCE 02 — COASTAL KERALA',
    tagTa: 'அனுபவம் 02 — கேரளா படகு இல்லம்',
    titleEn: 'Ocean Blue',
    titleTa: 'ஆலப்புழா & கொச்சி',
    italicEn: 'Beyond the horizon, in complete comfort.',
    italicTa: 'கடற்கரை மற்றும் படகு இல்லங்களுக்கு இனிமையான பயணம்.',
    descEn:
      'Long coastal expressways from Namakkal to Alleppey and Cochin. Whisper-quiet acoustic cabin with individual charging access for every row.',
    descTa:
      'நாமக்கல்லில் இருந்து ஆலப்புழா மற்றும் கொச்சிக்கு சத்தமில்லாத அமைதியான பயணம். ஒவ்வொரு வரிசையிலும் மொபைல் சார்ஜிங் வசதி.',
    notesEn: 'WHISPER-QUIET CABIN • ROW USB CHARGING • 22°C COOLING',
    notesTa: 'அமைதியான கேபின் • மொபைல் சார்ஜிங் • 22°C குளிரூட்டி',
    bgGradient: 'radial-gradient(circle at 52% 45%, #194A82 0%, #0C2442 48%, #040F1F 100%)',
    swatchColor: '#2563EB',
    accentHex: '#38BDF8',
    seatingEn: '135° Deep Recline',
    seatingTa: '135° சாயும் இருக்கைகள்',
    luggageEn: '25+ Trolleys Capacity',
    luggageTa: '25+ பெரிய பைகள்',
    permitEn: 'All-Kerala Tourist',
    permitTa: 'கேரளா சுற்றுலா அனுமதி',
  },
  {
    num: '03',
    tagEn: 'EXPERIENCE 03 — SACRED PILGRIMAGE',
    tagTa: 'அனுபவம் 03 — ஆன்மீக யாத்திரை',
    titleEn: 'Golden Temple',
    titleTa: 'திருப்பதி & சபரிமலை',
    italicEn: 'Devotion carried with grace and care.',
    italicTa: 'பெரியவர்கள் சிரமமின்றி செல்லும் புனித யாத்திரை.',
    descEn:
      'Thoughtfully paced for senior citizens and multi-generational families. Deep rear luggage bay holds irumudi, pooja baskets, and bags with zero aisle clutter.',
    descTa:
      'முதியவர்கள் மற்றும் குடும்பத்தினர் எளிதாக நடக்க தடங்கலற்ற நடைபாதை. இருமுடி மற்றும் பூஜை பொருட்களுக்கு தனி பின்புற அறை.',
    notesEn: 'ZERO AISLE CLUTTER • SENIOR-FRIENDLY • PUNCTUAL DAWN START',
    notesTa: 'சுத்தமான நடைபாதை • பெரியவர்களுக்கு ஏற்றது • அதிகாலை வருகை',
    bgGradient: 'radial-gradient(circle at 52% 45%, #5C3A18 0%, #2C1A09 48%, #120A03 100%)',
    swatchColor: '#D97706',
    accentHex: '#F59E0B',
    seatingEn: 'Wide Center Aisle',
    seatingTa: 'அகலமான நடைபாதை',
    luggageEn: 'Weather-Sealed Hold',
    luggageTa: 'பாதுகாப்பான லக்கேஜ் அறை',
    permitEn: 'Tirupati • Sabarimala',
    permitTa: 'திருப்பதி • சபரிமலை',
  },
  {
    num: '04',
    tagEn: 'EXPERIENCE 04 — PRIVATE CHARTER',
    tagTa: 'அனுபவம் 04 — திருமணம் & விசேஷம்',
    titleEn: 'Smoked Obsidian',
    titleTa: 'வினோத் விஐபி சேவை',
    italicEn: 'Timeless arrival for weddings & retreats.',
    italicTa: 'திருமண விசேஷம் மற்றும் குழு பயணத்திற்கு முதல் தேர்வு.',
    descEn:
      'Spotless executive presentation for wedding entourages and corporate offsites. Transparent written billing with zero hidden driver bata.',
    descTa:
      'திருமண விருந்தினர்கள் மற்றும் நிறுவன பயணத்திற்கு பளபளக்கும் சுத்தமான பஸ். மறைமுக கட்டணங்கள் இல்லாத வெளிப்படையான விலை.',
    notesEn: 'OWNER-OPERATED • TRANSPARENT BILLING • TN 37 AW 6052',
    notesTa: 'உரிமையாளர் சேவை • தெளிவான கட்டணம் • TN 37 AW 6052',
    bgGradient: 'radial-gradient(circle at 52% 45%, #2D2923 0%, #161513 48%, #090908 100%)',
    swatchColor: '#A68246',
    accentHex: '#A68246',
    seatingEn: 'VIP 23-Passenger',
    seatingTa: '23 நபர் விஐபி இருக்கை',
    luggageEn: 'Roof + Rear Carrier',
    luggageTa: 'ரூஃப் + பின்புற அறை',
    permitEn: '24/7 Owner Direct',
    permitTa: 'உரிமையாளர் நேரடி உதவி',
  },
];

export const ShowcaseHero: React.FC<ShowcaseHeroProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDays, setSelectedDays] = useState<'2 DAYS' | '4 DAYS' | '7 DAYS'>('4 DAYS');

  const current = EXPERIENCE_WORLDS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? EXPERIENCE_WORLDS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === EXPERIENCE_WORLDS.length - 1 ? 0 : prev + 1));
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    lang === 'ta'
      ? `வணக்கம்! வினோத் டிராவல்ஸ் (${BRAND_CONFIG.registrationNumber}) - ${current.titleTa} (${selectedDays}) பயணத்திற்கு வாடகை விபரம் தேவை.`
      : `Hello Vinoth Travels! I would like a charter quote for "${current.titleEn}" (${selectedDays}) on the 23-Seater Coach (${BRAND_CONFIG.registrationNumber}).`
  )}`;

  return (
    <section
      className="relative min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100dvh-4rem)] text-[#F9F7F2] flex flex-col justify-between overflow-hidden transition-all duration-700 border-b border-[rgba(249,247,242,0.12)]"
      style={{ background: current.bgGradient }}
    >
      {/* Signature Sunburst Volumetric Light Rays (Aura Aesthetic) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-screen"
        style={{
          backgroundImage:
            'repeating-conic-gradient(from 180deg at 50% -10%, rgba(255,255,255,0.16) 0deg 4deg, transparent 4deg 14deg)',
        }}
      />

      {/* Giant Watermark Serif Title Behind 3D Coach */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-serif text-[18vw] lg:text-[13vw] font-bold tracking-tight text-white/[0.045] whitespace-nowrap transition-all duration-500">
          {lang === 'ta' ? BRAND_CONFIG.brandTitleTamil : current.titleEn.toUpperCase()}
        </span>
      </div>

      {/* Main 3-Column Aura Stage */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-10 flex-1 flex flex-col justify-center py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          {/* LEFT COLUMN: Editorial Title, Italic Tagline, Story & CTA */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-3 sm:space-y-4 text-center lg:text-left">
            <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.22em] text-[#F9F7F2]/75 uppercase">
              {lang === 'ta' ? current.tagTa : current.tagEn}
            </div>

            <div className="space-y-1">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#F9F7F2] leading-[1.08]">
                {lang === 'ta' ? current.titleTa : current.titleEn}
              </h1>
              <p className="font-serif italic text-base sm:text-xl text-[#F9F7F2]/80">
                {lang === 'ta' ? current.italicTa : current.italicEn}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#F9F7F2]/75 font-sans leading-relaxed max-w-md mx-auto lg:mx-0">
              {lang === 'ta' ? current.descTa : current.descEn}
            </p>

            <div className="text-[10px] font-mono tracking-widest text-[#A68246] uppercase pt-1">
              {lang === 'ta' ? current.notesTa : current.notesEn}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <button
                onClick={onOpenConcierge}
                className="min-h-[44px] px-5 border border-[#F9F7F2]/40 hover:border-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#111110] text-[#F9F7F2] font-mono text-[11px] tracking-[0.16em] uppercase transition active:scale-98"
              >
                {lang === 'ta' ? 'பயண விபரம் கேட்க' : 'DISCOVER THIS COACH'}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 border border-[rgba(249,247,242,0.22)] hover:border-[#25D366] text-[#F9F7F2]/90 hover:text-[#25D366] font-mono text-[11px] tracking-wider uppercase transition flex items-center space-x-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WHATSAPP'}</span>
              </a>

              <a
                href={`tel:${BRAND_CONFIG.conciergePhone}`}
                className="min-h-[44px] px-3.5 border border-[rgba(249,247,242,0.22)] text-[#F9F7F2]/90 font-mono text-[11px] flex items-center space-x-1.5 sm:hidden"
              >
                <Phone className="w-3.5 h-3.5 text-[#A68246]" />
                <span>{lang === 'ta' ? 'அழைக்க' : 'CALL'}</span>
              </a>
            </div>
          </div>

          {/* CENTER COLUMN: Floating Interactive 3D Coach */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex items-center justify-center">
            <div className="w-full h-[230px] sm:h-[340px] lg:h-[470px] relative">
              <Coach3DCanvas
                activeStage={activeIndex}
                accentColor={current.accentHex}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Spec Hairlines, Duration Selector, Book CTA & Chapter List */}
          <div className="hidden lg:flex lg:col-span-3 order-3 flex-col space-y-5 pl-4 border-l border-[rgba(249,247,242,0.12)]">
            {/* Key Specs Table */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[rgba(249,247,242,0.10)]">
                <span className="font-mono text-[10px] tracking-widest text-[#F9F7F2]/50 uppercase">
                  {lang === 'ta' ? 'இருக்கை' : 'SEATING'}
                </span>
                <span className="font-sans font-medium text-[#F9F7F2]">
                  {lang === 'ta' ? current.seatingTa : current.seatingEn}
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[rgba(249,247,242,0.10)]">
                <span className="font-mono text-[10px] tracking-widest text-[#F9F7F2]/50 uppercase">
                  {lang === 'ta' ? 'லக்கேஜ்' : 'LUGGAGE'}
                </span>
                <span className="font-sans font-medium text-[#F9F7F2]">
                  {lang === 'ta' ? current.luggageTa : current.luggageEn}
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[rgba(249,247,242,0.10)]">
                <span className="font-mono text-[10px] tracking-widest text-[#F9F7F2]/50 uppercase">
                  {lang === 'ta' ? 'அனுமதி' : 'PERMIT'}
                </span>
                <span className="font-mono text-[11px] text-[#A68246] font-semibold">
                  {lang === 'ta' ? current.permitTa : current.permitEn}
                </span>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="space-y-2">
              <div className="font-mono text-[10px] tracking-widest text-[#F9F7F2]/50 uppercase">
                {lang === 'ta' ? 'பயண நாட்கள்' : 'CHARTER DURATION'}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['2 DAYS', '4 DAYS', '7 DAYS'] as const).map((d) => {
                  const isSel = selectedDays === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDays(d)}
                      className={`h-8 text-[10px] font-mono tracking-wider border transition ${
                        isSel
                          ? 'bg-[#F9F7F2] text-[#111110] border-[#F9F7F2] font-bold'
                          : 'border-[rgba(249,247,242,0.22)] text-[#F9F7F2]/75 hover:border-[#F9F7F2]'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Reserve CTA */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div>
                <div className="font-mono text-xs text-[#A68246] font-bold tabular-nums">
                  {BRAND_CONFIG.registrationNumber}
                </div>
                <div className="text-[10px] text-[#F9F7F2]/55 font-sans">
                  {lang === 'ta' ? 'நாமக்கல்' : 'Namakkal Hub'}
                </div>
              </div>
              <button
                onClick={onOpenConcierge}
                className="flex-1 h-10 bg-[#F9F7F2] hover:bg-[#A68246] text-[#111110] font-mono text-[11px] font-bold tracking-widest uppercase transition"
              >
                {lang === 'ta' ? 'முன்பதிவு செய்ய' : 'REQUEST QUOTE'}
              </button>
            </div>

            {/* Numbered Vertical Chapter List (01..04) */}
            <div className="pt-3 border-t border-[rgba(249,247,242,0.12)] space-y-1.5">
              {EXPERIENCE_WORLDS.map((w, idx) => {
                const isAct = idx === activeIndex;
                return (
                  <button
                    key={w.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between py-1 text-left transition ${
                      isAct ? 'text-[#F9F7F2]' : 'text-[#F9F7F2]/40 hover:text-[#F9F7F2]/80'
                    }`}
                  >
                    <span className="flex items-center space-x-2.5">
                      <span className="font-mono text-[10px]">{w.num}</span>
                      <span className={`text-xs font-sans ${isAct ? 'font-semibold' : ''}`}>
                        {lang === 'ta' ? w.titleTa : w.titleEn}
                      </span>
                    </span>
                    {isAct && <span className="w-1.5 h-1.5 rounded-full bg-[#A68246]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Aura Navigation Bar: DRAG TO EXPLORE | < • • • • > 01 / 04 | SCROLL ↓ */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-3.5 pb-20 md:py-4 flex items-center justify-between border-t border-[rgba(249,247,242,0.08)]">
        {/* Left Hint */}
        <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono tracking-[0.2em] text-[#F9F7F2]/55 uppercase">
          <span className="w-5 h-[1px] bg-[#F9F7F2]/35" />
          <span>{lang === 'ta' ? '3D சுழற்ற இழுக்கவும்' : 'DRAG TO EXPLORE'}</span>
        </div>

        {/* Center Swatch Carousel */}
        <div className="flex items-center space-x-3 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={handlePrev}
            className="w-7 h-7 rounded-full border border-[rgba(249,247,242,0.2)] flex items-center justify-center text-[#F9F7F2]/75 hover:border-[#F9F7F2] hover:text-white transition"
            aria-label="Previous experience"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center space-x-2">
            {EXPERIENCE_WORLDS.map((w, idx) => {
              const isAct = idx === activeIndex;
              return (
                <button
                  key={w.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${w.titleEn}`}
                  className={`rounded-full transition-all ${
                    isAct
                      ? 'w-5 h-5 ring-2 ring-[#F9F7F2] ring-offset-2 ring-offset-[#111110]'
                      : 'w-3 h-3 opacity-60 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: w.swatchColor }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-7 h-7 rounded-full border border-[rgba(249,247,242,0.2)] flex items-center justify-center text-[#F9F7F2]/75 hover:border-[#F9F7F2] hover:text-white transition"
            aria-label="Next experience"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <span className="font-mono text-[11px] text-[#F9F7F2]/75 pl-1 tabular-nums">
            {current.num} / 0{EXPERIENCE_WORLDS.length}
          </span>
        </div>

        {/* Right Scroll Down Anchor */}
        <a
          href="#coach-gallery"
          className="hidden sm:flex items-center space-x-1.5 text-[10px] font-mono tracking-[0.2em] text-[#F9F7F2]/60 hover:text-[#A68246] uppercase transition"
        >
          <span>{lang === 'ta' ? 'கீழே பார்க்க' : 'SCROLL'}</span>
          <ArrowDown className="w-3 h-3 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
