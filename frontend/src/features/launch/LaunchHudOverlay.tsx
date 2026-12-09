import React, { useState } from 'react';
import { BRAND_CONFIG, SIGNATURE_CIRCUITS, type CircuitItem } from '../../config/brandConfig';
import { MessageCircle, Download, Move3d, ArrowRight, ChevronDown, Shield } from 'lucide-react';
import { downloadBrandVCard } from '../showcase/utils/vcardHelper';

interface LaunchHudOverlayProps {
  scrollProgress: number;
  lang: 'en' | 'ta';
  onOpenConcierge: (circuit?: CircuitItem | null) => void;
  onJumpToChapter: (chapterIndex: number) => void;
  onOpenCrewLogin: () => void;
}

export function getChapterIndex(p: number): number {
  if (p < 0.2) return 0;
  if (p < 0.42) return 1;
  if (p < 0.65) return 2;
  if (p < 0.85) return 3;
  return 4;
}

export const LaunchHudOverlay: React.FC<LaunchHudOverlayProps> = ({
  scrollProgress,
  lang,
  onOpenConcierge,
  onJumpToChapter,
  onOpenCrewLogin,
}) => {
  const activeChapter = getChapterIndex(scrollProgress);
  const isLightBackdrop = scrollProgress >= 0.42;
  const [selectedRouteId, setSelectedRouteId] = useState<string>(SIGNATURE_CIRCUITS[0].id);

  const selectedRoute =
    SIGNATURE_CIRCUITS.find((c) => c.id === selectedRouteId) || SIGNATURE_CIRCUITS[0];

  const cardSurface = isLightBackdrop
    ? 'bg-white/95 text-[#111110] border-[rgba(17,17,16,0.12)]'
    : 'bg-[#181715]/92 text-[#F9F7F2] border-[rgba(249,247,242,0.14)]';

  const mutedText = isLightBackdrop ? 'text-[#111110]/70' : 'text-[#F9F7F2]/75';

  const whatsappQuickUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    lang === 'ta'
      ? `வணக்கம்! வினோத் டிராவல்ஸ் (${BRAND_CONFIG.registrationNumber}) - ${selectedRoute.titleTa} பயணத்திற்கு வாடகை விபரம் தேவை.`
      : `Hello Vinoth Travels! I would like a charter quote for "${selectedRoute.titleEn}" on the 23-Seater Executive Coach (${BRAND_CONFIG.registrationNumber}).`
  )}`;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-3 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-20 md:pb-8">
      {/* Right-Edge Vertical Chapter Progress Indicator (01 - 05) */}
      <div className="pointer-events-auto fixed right-2.5 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end space-y-2.5">
        {['01', '02', '03', '04', '05'].map((num, idx) => {
          const isAct = activeChapter === idx;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onJumpToChapter(idx)}
              aria-label={`Jump to chapter ${num}`}
              className="group flex items-center space-x-2 py-0.5"
            >
              <span
                className={`font-mono text-[10px] transition-opacity ${
                  isAct
                    ? 'opacity-100 font-bold text-[#A68246]'
                    : 'opacity-0 group-hover:opacity-80 ' + mutedText
                }`}
              >
                {num}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isAct
                    ? 'w-2 h-6 bg-[#A68246]'
                    : isLightBackdrop
                    ? 'w-1.5 h-1.5 bg-[#111110]/25 hover:bg-[#A68246]'
                    : 'w-1.5 h-1.5 bg-[#F9F7F2]/30 hover:bg-[#A68246]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Top Compact Status / Chapter Pill (Always Visible) */}
      <div className="flex items-center justify-between max-w-7xl mx-auto w-full pr-6">
        <div
          className={`inline-flex items-center space-x-2 px-3 py-1 rounded border text-[10px] sm:text-[11px] font-mono tracking-widest uppercase transition-colors duration-500 ${cardSurface}`}
        >
          <span className="text-[#A68246] font-bold tabular-nums">
            0{activeChapter + 1} / 05
          </span>
          <span className="opacity-30">•</span>
          <span>
            {activeChapter === 0 && (lang === 'ta' ? 'அதிகாரப்பூர்வ அறிமுகம்' : 'OFFICIAL LAUNCH')}
            {activeChapter === 1 && (lang === 'ta' ? 'நெடுஞ்சாலை & மலைப்பாதை' : 'PRECISION TOURING')}
            {activeChapter === 2 && (lang === 'ta' ? '23 இருக்கை எக்ஸ்-ரே பார்வை' : 'CABIN ARCHITECTURE')}
            {activeChapter === 3 && (lang === 'ta' ? 'தனி லக்கேஜ் அறைகள்' : 'CLUTTER-FREE CABIN')}
            {activeChapter === 4 && (lang === 'ta' ? 'தேதி முன்பதிவு' : 'RESERVE YOUR DATES')}
          </span>
        </div>

        {/* Chapter 5 Interactive 360 Hint */}
        {activeChapter === 4 && (
          <div
            className={`hidden sm:inline-flex items-center space-x-1.5 px-3 py-1 rounded border text-[11px] font-mono ${cardSurface}`}
          >
            <Move3d className="w-3.5 h-3.5 text-[#A68246]" />
            <span>{lang === 'ta' ? '360° சுழற்ற இழுக்கவும்' : 'Drag 3D Coach to Inspect 360°'}</span>
          </div>
        )}
      </div>

      {/* Bottom / Side Editorial Story Card (Keeps center clear on mobile so 3D coach shines) */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-4 pr-5 sm:pr-8">
        {/* CHAPTER 01 */}
        {activeChapter === 0 && (
          <div
            className={`pointer-events-auto max-w-lg p-4 sm:p-6 rounded-lg border transition-all duration-300 space-y-2.5 ${cardSurface}`}
          >
            <div className="text-[11px] font-mono text-[#A68246] tracking-wider uppercase tabular-nums">
              {BRAND_CONFIG.registrationNumber} • {lang === 'ta' ? BRAND_CONFIG.baseHubsTamil : BRAND_CONFIG.baseHubs}
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'ta'
                ? 'வினோத் டிராவல்ஸ்: குடும்பப் பயணத்திற்கான முதல் தர சொகுசு.'
                : 'VINOTH TRAVELS: Private Group Travel, Elevated.'}
            </h1>
            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${mutedText}`}>
              {lang === 'ta'
                ? '23 ஆடம்பர புஷ்-பேக் இருக்கைகள், முழு லக்கேஜ் வசதி மற்றும் உரிமையாளரே இயக்கும் பாதுகாப்பான சுற்றுலா பேருந்து.'
                : '23-Seater Executive Tour Coach engineered for effortless South India family tours, temple yatras, and VIP charters.'}
            </p>
            <div className="pt-1 flex items-center space-x-2 text-[11px] font-mono text-[#A68246]">
              <ChevronDown className="w-4 h-4 animate-bounce" />
              <span>{lang === 'ta' ? 'பார்க்க கீழே ஸ்க்ரோல் செய்யவும்' : 'Scroll to begin 3D tour'}</span>
            </div>
          </div>
        )}

        {/* CHAPTER 02 */}
        {activeChapter === 1 && (
          <div
            className={`pointer-events-auto max-w-lg p-4 sm:p-6 rounded-lg border transition-all duration-300 space-y-2.5 ${cardSurface}`}
          >
            <div className="text-[11px] font-mono text-[#A68246] tracking-wider uppercase">
              {lang === 'ta' ? 'TN • KL • KA • AP மாநில அனுமதி' : 'ALL-SOUTH TOURIST PERMIT • TN • KL • KA • AP'}
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'ta'
                ? 'மலைப்பாதைகளுக்கு ஏற்ற உறுதியான சஸ்பென்ஷன்.'
                : 'Built for Western Ghats & Highways.'}
            </h2>
            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${mutedText}`}>
              {lang === 'ta'
                ? 'மூணார், வால்பாறை, கொல்லிமலை மற்றும் சபரிமலை மலைப்பாதைகளில் குலுங்காமல் சீராகச் செல்லும் அனுபவமிக்க ஓட்டுநர் சேவை.'
                : 'Tuned touring suspension for Munnar, Valparai, Kolli Hills, and Sabarimala hairpins with valid All-South India commercial permits.'}
            </p>
          </div>
        )}

        {/* CHAPTER 03 */}
        {activeChapter === 2 && (
          <div
            className={`pointer-events-auto max-w-lg p-4 sm:p-6 rounded-lg border transition-all duration-300 space-y-2.5 ${cardSurface}`}
          >
            <div className="text-[11px] font-mono text-[#A68246] tracking-wider uppercase tabular-nums">
              {lang === 'ta' ? '23 புஷ்-பேக் இருக்கைகள் • 135° சாய்வு' : '23 SEATS • 2×1 EXECUTIVE LAYOUT • 22°C AC'}
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'ta'
                ? '23 சாயும் புஷ்-பேக் இருக்கைகள்.'
                : '23 Ergonomic Push-Back Seats.'}
            </h2>
            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${mutedText}`}>
              {lang === 'ta'
                ? 'நல்ல கால் இடைவெளி, சக்திவாய்ந்த இரட்டை ஏசி, ஒவ்வொரு வரிசையிலும் சார்ஜிங் வசதி — ஸ்லீப்பர் பஸ் அல்ல, முழுமையான சொகுசு இருக்கைகள்.'
                : 'Generous legroom, dual-zone climate control, wide center aisle, and individual row charging points for zero-fatigue journeys.'}
            </p>
          </div>
        )}

        {/* CHAPTER 04 */}
        {activeChapter === 3 && (
          <div
            className={`pointer-events-auto max-w-lg p-4 sm:p-6 rounded-lg border transition-all duration-300 space-y-2.5 ${cardSurface}`}
          >
            <div className="text-[11px] font-mono text-[#A68246] tracking-wider uppercase">
              {lang === 'ta' ? 'முழு நீள மேற்கூரை ரேக் + பின்புற அறை' : 'FULL-SPAN ROOF RACK + REAR HOLD'}
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'ta'
                ? 'நடைபாதையில் பைகளில்லாத சுத்தமான பயணம்.'
                : 'Full-Span Roof & Rear Luggage Bays.'}
            </h2>
            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${mutedText}`}>
              {lang === 'ta'
                ? '7 நாள் கேரளா சுற்றுலா, திருமணப் பெட்டிகள் மற்றும் ஆன்மீக யாத்திரை பைகளை வைக்க தனி அறைகள் — உள்ளே நடைபாதை எப்போதும் தடங்கலற்றது.'
                : 'Engineered for 7-day family tours, wedding guest baggage, and temple yatras without ever blocking cabin walking aisles.'}
            </p>
          </div>
        )}

        {/* CHAPTER 05: INTERACTIVE VIP CHARTER CONCIERGE */}
        {activeChapter === 4 && (
          <div
            className={`pointer-events-auto w-full max-w-2xl p-4 sm:p-6 rounded-lg border transition-all duration-300 space-y-4 ${cardSurface}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono text-[#A68246] tracking-wider uppercase">
                  {lang === 'ta' ? 'உடனடி முன்பதிவு' : 'VIP CHARTER CONCIERGE'}
                </div>
                <h2 className="font-serif text-xl sm:text-3xl font-bold tracking-tight">
                  {lang === 'ta' ? 'உங்கள் பயணத் தேதியை உறுதி செய்யுங்கள்' : 'Reserve Your Dates Today'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onOpenCrewLogin}
                className={`text-[10px] font-mono flex items-center space-x-1 opacity-60 hover:opacity-100 transition`}
              >
                <Shield className="w-3 h-3" />
                <span>{lang === 'ta' ? 'Crew Login' : 'Crew Login'}</span>
              </button>
            </div>

            {/* Interactive Route Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SIGNATURE_CIRCUITS.map((circuit) => {
                const isSel = selectedRouteId === circuit.id;
                return (
                  <button
                    key={circuit.id}
                    type="button"
                    onClick={() => setSelectedRouteId(circuit.id)}
                    className={`p-2.5 rounded border text-left transition ${
                      isSel
                        ? 'bg-[#111110] text-[#F9F7F2] border-[#A68246]'
                        : 'bg-[#F4F1EA]/70 text-[#111110] border-[rgba(17,17,16,0.18)] hover:border-[#A68246]'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#A68246] font-semibold">
                      {lang === 'ta' ? circuit.durationTa : circuit.duration}
                    </div>
                    <div className="text-xs font-sans font-semibold leading-snug mt-0.5">
                      {lang === 'ta' ? circuit.titleTa : circuit.titleEn}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] px-4 rounded bg-[#1B3B2B] hover:opacity-95 text-white font-sans font-semibold text-xs flex items-center justify-center space-x-2 transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப் வாடகை விபரம்' : 'WhatsApp Charter Quote'}</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenConcierge(selectedRoute)}
                className="flex-1 min-h-[46px] px-4 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs flex items-center justify-center space-x-1.5 transition"
              >
                <span>{lang === 'ta' ? 'முன்பதிவு படிவம்' : 'Customize & Book'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={downloadBrandVCard}
                className="min-h-[46px] px-4 rounded border border-[rgba(17,17,16,0.18)] hover:border-[#A68246] font-sans font-semibold text-xs flex items-center justify-center space-x-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-[#A68246]" />
                <span>{lang === 'ta' ? 'எண் சேமிக்க (.vcf)' : 'Save Contact'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
