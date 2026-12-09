import React, { useState } from 'react';
import { COACH_SPECS, BRAND_CONFIG } from '../../../config/brandConfig';
import { Check } from 'lucide-react';

interface CoachBlueprintSectionProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const CoachBlueprintSection: React.FC<CoachBlueprintSectionProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const [activeTab, setActiveTab] = useState<'cabin' | 'luggage' | 'safety'>('cabin');

  const currentCategory = COACH_SPECS.find((spec) => spec.id === activeTab) || COACH_SPECS[0];

  return (
    <section id="the-coach" className="bg-[#F9F7F2] text-[#111110] py-16 sm:py-24 border-b border-[rgba(17,17,16,0.10)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[rgba(17,17,16,0.10)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A68246]" />
              <span>{lang === 'ta' ? 'வாகனக் கட்டமைப்பு விபரங்கள்' : 'Engineering & Fleet Architecture'}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-5xl font-bold tracking-tight text-[#111110]">
              {lang === 'ta' ? '23 நபர் சொகுசு ஏசி பஸ்' : 'The 23-Seater Executive Tour Coach'}
            </h2>
            <p className="text-sm text-[#111110]/75 font-sans leading-relaxed">
              {lang === 'ta'
                ? '23 பேர் வசதியாக சாய்ந்து அமரும் புஷ்-பேக் இருக்கைகள், அகலமான நடைபாதை மற்றும் பைகளை வைக்க தனி லக்கேஜ் அறை கொண்ட சுற்றுலா பஸ் (ஸ்லீப்பர் பஸ் அல்ல).'
                : 'Purpose-engineered with 23 deep push-back reclining seats and dual exterior/interior luggage bays for long-distance South Indian family touring.'}
            </p>
          </div>

          {/* Explicit Clarification Badge */}
          <div className="mt-4 md:mt-0 px-3.5 py-2 rounded border border-[rgba(17,17,16,0.14)] bg-white text-xs font-mono text-[#111110] flex items-center space-x-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#1B3B2B] shrink-0" />
            <span>
              <strong>{lang === 'ta' ? BRAND_CONFIG.vehicleClassTamil : BRAND_CONFIG.vehicleClass}</strong> • {BRAND_CONFIG.registrationNumber}
            </span>
          </div>
        </div>

        {/* Visual Seating Blueprint & Aisle Architecture Schematics */}
        <div className="bg-white rounded-lg border border-[rgba(17,17,16,0.10)] p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[rgba(17,17,16,0.08)] gap-3">
            <div>
              <span className="text-xs font-mono font-semibold text-[#A68246] tracking-wider uppercase">
                {lang === 'ta' ? 'உட்புற இருக்கை வரைபடம்' : 'Cabin Layout Blueprint'}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#111110]">
                {lang === 'ta' ? '23 ஆடம்பர இருக்கைகள் • அகலமான நடைபாதை' : '23 Executive Seats • Unobstructed Center Aisle'}
              </h3>
            </div>
            <div className="flex items-center space-x-4 text-xs font-mono text-[#111110]/70">
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#111110]" />
                <span>{lang === 'ta' ? 'புஷ்-பேக் இருக்கைகள்' : 'Push-Back Seats'}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#A68246]" />
                <span>{lang === 'ta' ? 'லக்கேஜ் அறை' : 'Luggage Bays'}</span>
              </span>
            </div>
          </div>

          {/* Schematic Diagram Grid */}
          <div className="p-3.5 sm:p-6 bg-[#F9F7F2] rounded border border-[rgba(17,17,16,0.08)] font-mono text-xs">
            {/* Mobile Vertical Floorplan (< sm) — Zero Horizontal Scroll */}
            <div className="sm:hidden space-y-2.5">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 rounded bg-[#1B3B2B] text-white font-semibold text-[11px]">
                  {lang === 'ta' ? 'பயணிகள் வாசல்' : 'PASSENGER ENTRY'}
                </div>
                <div className="p-2 rounded bg-[#111110] text-[#F9F7F2] font-semibold text-[11px]">
                  {lang === 'ta' ? 'ஓட்டுநர் இருக்கை' : 'CHAUFFEUR'}
                </div>
              </div>

              <div className="space-y-1.5">
                {[1, 2, 3, 4, 5, 6].map((row) => (
                  <div key={`mob-row-${row}`} className="grid grid-cols-5 gap-1.5 items-center text-center">
                    <div className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] font-bold text-[11px]">
                      {row}A
                    </div>
                    <div className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] font-bold text-[11px]">
                      {row}B
                    </div>
                    <div className="text-[9px] text-[#111110]/45 font-sans">
                      {row === 3 ? (lang === 'ta' ? 'நடைபாதை' : 'AISLE') : '↕'}
                    </div>
                    <div className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] font-bold text-[11px] col-span-2">
                      {row}C
                    </div>
                  </div>
                ))}
                {/* Last 5-Seater Row */}
                <div className="grid grid-cols-5 gap-1.5 text-center pt-1">
                  {[19, 20, 21, 22, 23].map((seatNum) => (
                    <div key={seatNum} className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] font-bold text-[11px]">
                      S{seatNum}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#A68246]/15 border border-[#A68246] text-[#8E6D35] font-bold text-[11px] text-center">
                {lang === 'ta' ? 'பின்புற பெரிய லக்கேஜ் அறை (25+ பைகள்)' : 'REAR LUGGAGE COMPARTMENT (25+ BAGS)'}
              </div>
            </div>

            {/* Desktop Horizontal Floorplan (sm+) */}
            <div className="hidden sm:block">
              <div className="flex items-center justify-between text-[11px] text-[#111110]/60 pb-3 border-b border-[rgba(17,17,16,0.08)]">
                <span>◄ {lang === 'ta' ? 'முன்புறம் (ஓட்டுநர் & வாசல்)' : 'FRONT (CHAUFFEUR COCKPIT & ENTRY)'}</span>
                <span>{lang === 'ta' ? 'பின்புறம் (லக்கேஜ் அறை)' : 'REAR (LUGGAGE COMPARTMENT & EMERGENCY EXIT)'} ►</span>
              </div>

              <div className="py-4 space-y-2 overflow-x-auto">
                <div className="grid grid-cols-8 gap-2 min-w-[500px] text-center">
                  <div className="p-2 rounded bg-[#111110] text-[#F9F7F2] font-semibold text-[10px] flex items-center justify-center">
                    {lang === 'ta' ? 'ஓட்டுநர்' : 'DRIVER'}
                  </div>
                  {[1, 2, 3, 4, 5, 6].map((row) => (
                    <div key={`left-${row}`} className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] text-[#111110] font-bold shadow-xs">
                      R{row}A
                    </div>
                  ))}
                  <div className="row-span-3 p-2 rounded bg-[#A68246]/15 border border-[#A68246] text-[#A68246] font-bold text-[10px] flex items-center justify-center tracking-tight">
                    {lang === 'ta' ? (
                      <>பின்புற<br />லக்கேஜ்<br />அறை</>
                    ) : (
                      <>REAR<br />LUGGAGE<br />BAY</>
                    )}
                  </div>

                  <div className="p-2 rounded bg-emerald-950 text-white font-semibold text-[10px] flex items-center justify-center">
                    {lang === 'ta' ? 'வாசல்' : 'ENTRY'}
                  </div>
                  {[1, 2, 3, 4, 5, 6].map((row) => (
                    <div key={`left2-${row}`} className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] text-[#111110] font-bold shadow-xs">
                      R{row}B
                    </div>
                  ))}

                  <div className="col-span-7 py-1 px-3 bg-[rgba(17,17,16,0.03)] border-y border-dashed border-[rgba(17,17,16,0.12)] text-[10px] text-center text-[#111110]/60 tracking-widest">
                    {lang === 'ta'
                      ? 'சுத்தமான தடங்கலற்ற நடைபாதை • லக்கேஜ் வைக்கத் தனி இடம்'
                      : '100% UNRESTRICTED WALKING AISLE • ZERO BAGGAGE IN CABIN PATH'}
                  </div>

                  <div className="p-2 rounded bg-[#F9F7F2] text-transparent text-[10px]">.</div>
                  {[1, 2, 3, 4, 5, 6].map((row) => (
                    <div key={`right-${row}`} className="p-2 rounded bg-white border border-[rgba(17,17,16,0.15)] text-[#111110] font-bold shadow-xs">
                      R{row}C
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[rgba(17,17,16,0.08)] flex flex-wrap items-center justify-between text-[11px] text-[#111110]/70 gap-2">
              <span className="flex items-center space-x-1 text-[#1B3B2B] font-semibold">
                <Check className="w-3.5 h-3.5" />
                <span>{lang === 'ta' ? 'அனைத்து இருக்கைகளுக்கும் முழுமையான புஷ்-பேக் சாய்வு' : 'Full 135° Push-Back Recline on All Rows'}</span>
              </span>
              <span className="flex items-center space-x-1 text-[#1B3B2B] font-semibold">
                <Check className="w-3.5 h-3.5" />
                <span>{lang === 'ta' ? 'மேல்புற ரேக் மற்றும் பின்புற லக்கேஜ் அறை' : 'Overhead Parcel Racks + Deep Rear Hold'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Specification Category Tabs */}
        <div className="space-y-6">
          <div className="flex border-b border-[rgba(17,17,16,0.10)] overflow-x-auto space-x-2 pb-1">
            {COACH_SPECS.map((spec) => {
              const isSelected = activeTab === spec.id;
              return (
                <button
                  key={spec.id}
                  onClick={() => setActiveTab(spec.id)}
                  className={`px-5 py-3 text-sm font-sans font-semibold transition border-b-2 whitespace-nowrap -mb-[2px] ${
                    isSelected
                      ? 'border-[#A68246] text-[#A68246]'
                      : 'border-transparent text-[#111110]/60 hover:text-[#111110]'
                  }`}
                >
                  {lang === 'ta' ? spec.labelTa : spec.labelEn}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-sans text-[#111110]/70 italic">
            {lang === 'ta' ? currentCategory.taglineTa : currentCategory.taglineEn}
          </p>

          {/* Cards Grid for Selected Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {currentCategory.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] space-y-3 shadow-xs hover:border-[#A68246]/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-serif text-lg font-bold text-[#111110]">
                    {lang === 'ta' ? feat.titleTa : feat.titleEn}
                  </h4>
                  {feat.metric && (
                    <span className="px-2.5 py-0.5 rounded bg-[#F9F7F2] border border-[rgba(17,17,16,0.10)] text-[10px] font-mono font-semibold text-[#A68246] shrink-0">
                      {feat.metric}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#111110]/75 font-sans leading-relaxed">
                  {lang === 'ta' ? feat.descTa : feat.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Booking Prompt Callout */}
        <div className="p-6 rounded-lg bg-[#111110] text-[#F9F7F2] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl font-bold">
              {lang === 'ta' ? 'உங்கள் குடும்பப் பயணத்திற்கு வாகனத்தை முன்பதிவு செய்யவா?' : 'Ready to reserve this coach for your dates?'}
            </h4>
            <p className="text-xs text-[#F9F7F2]/70 font-sans">
              {lang === 'ta'
                ? 'நாமக்கல் & திருச்செங்கோடு முதல் தென்னிந்தியாவின் எந்த இடத்திற்கும் நேரடி சார்ட்டர் சேவை.'
                : 'Direct charter departures from Namakkal & Tiruchengode with transparent per-km billing.'}
            </p>
          </div>

          <button
            onClick={onOpenConcierge}
            className="h-10 px-5 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs tracking-wide shrink-0 transition"
          >
            {lang === 'ta' ? 'தேதிகளை சரிபார்க்க' : 'Check Date Availability'}
          </button>
        </div>
      </div>
    </section>
  );
};
