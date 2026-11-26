import React from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { ShieldCheck, MessageCircle, ArrowRight, MapPin, Users, Luggage } from 'lucide-react';

interface ShowcaseHeroProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const ShowcaseHero: React.FC<ShowcaseHeroProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const whatsappBookingUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    `Hello Garuda Travels! I would like to inquire about booking the 23-Seater Executive Coach (TN 37 AW 6052) for an upcoming group trip from ${BRAND_CONFIG.baseHubs}.`
  )}`;

  return (
    <section className="relative bg-[#111110] text-[#F9F7F2] pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[rgba(249,247,242,0.12)] overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,rgba(166,130,70,0.14)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Launch Banner */}
        <div className="flex items-center space-x-2 text-[11px] font-mono tracking-widest text-[#A68246] uppercase mb-6 animate-editorial-reveal">
          <span className="w-2 h-2 rounded-full bg-[#A68246] animate-pulse" />
          <span>
            {lang === 'ta'
              ? 'அதிகாரப்பூர்வ அறிமுகம் • நாமக்கல் & திருச்செங்கோடு'
              : 'Official Launch • Namakkal & Tiruchengode'}
          </span>
          <span className="text-[#F9F7F2]/30">•</span>
          <span className="text-[#F9F7F2]/70 tabular-nums">{BRAND_CONFIG.registrationNumber}</span>
        </div>

        {/* Main Headline */}
        <div className="max-w-4xl space-y-6">
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F9F7F2] leading-[1.08] capitalize">
            {lang === 'ta' ? (
              <>
                குடும்ப மற்றும் குழுப் பயணங்களுக்கான <br />
                <span className="text-[#A68246] italic font-serif">முதல் தர சொகுசு</span> அனுபவம்.
              </>
            ) : (
              <>
                Private Group Travel, <br />
                <span className="text-[#A68246] italic font-serif">Elevated to First Class.</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-[#F9F7F2]/80 font-sans max-w-2xl leading-relaxed">
            {lang === 'ta'
              ? '23-பயணிகளுக்கான சொகுசு புஷ்-பேக் இருக்கைகள், உடமைகளுக்கான முழுமையான பிரத்யேக லக்கேஜ் கேரியர்கள் மற்றும் பல வருட அனுபவமிக்க உரிமையாளரே இயக்கும் பாதுகாப்புடன் தென்னிந்திய சுற்றுலா பயணம்.'
              : 'Bespoke 23-passenger executive push-back seating, heavy-duty dedicated luggage carriers keeping cabin aisles 100% clear, and trusted owner-chauffeur precision across Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh.'}
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
            <button
              onClick={onOpenConcierge}
              className="h-12 px-6 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-sm tracking-wide transition active:scale-98 flex items-center justify-center space-x-2 shadow-sm"
            >
              <span>{lang === 'ta' ? 'சார்ட்டர் கட்டண விபரம் பெற' : 'Request Charter Quote'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-5 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#25D366] text-[#F9F7F2] hover:text-[#25D366] font-sans font-semibold text-sm transition flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>{lang === 'ta' ? 'வாட்ஸ்அப் மூலம் பேச' : 'WhatsApp Concierge'}</span>
            </a>

            <a
              href="#the-coach"
              className="h-12 px-4 text-[#F9F7F2]/70 hover:text-[#F9F7F2] font-sans text-xs flex items-center justify-center space-x-1 transition underline sm:no-underline"
            >
              <span>{lang === 'ta' ? 'வாகன விபரங்கள் காண்க' : 'Explore Coach Specs'}</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* Crisp Specification Strip (Separated by 1px Hairlines) */}
        <div className="mt-14 pt-8 border-t border-[rgba(249,247,242,0.12)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[rgba(249,247,242,0.12)]">
            {/* Stat 1: Seating */}
            <div className="md:px-6 first:pl-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <Users className="w-4 h-4" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'இருக்கைகள்' : 'Capacity'}
                </span>
              </div>
              <div className="font-serif text-2xl font-bold tracking-tight text-[#F9F7F2]">
                23 {lang === 'ta' ? 'நபர்கள்' : 'Passengers'}
              </div>
              <div className="text-xs text-[#F9F7F2]/60 font-sans">
                {lang === 'ta' ? 'சொகுசு புஷ்-பேக் இருக்கைகள்' : 'Executive Push-Back Seating'}
              </div>
            </div>

            {/* Stat 2: Luggage */}
            <div className="md:px-6 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <Luggage className="w-4 h-4" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'லக்கேஜ் அமைப்பு' : 'Luggage Bays'}
                </span>
              </div>
              <div className="font-serif text-2xl font-bold tracking-tight text-[#F9F7F2]">
                {lang === 'ta' ? 'முழு லக்கேஜ் அறை' : 'Dedicated Bays'}
              </div>
              <div className="text-xs text-[#F9F7F2]/60 font-sans">
                {lang === 'ta' ? 'உட்புற ரேக் + பின்புற பெரிய அறை' : 'Overhead Racks & Rear Hold'}
              </div>
            </div>

            {/* Stat 3: Chauffeur Standard */}
            <div className="md:px-6 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'ஓட்டுனர் பொறுப்பு' : 'Chauffeur Standard'}
                </span>
              </div>
              <div className="font-serif text-2xl font-bold tracking-tight text-[#F9F7F2]">
                {lang === 'ta' ? 'உரிமையாளரே ஓட்டுனர்' : 'Owner-Operated'}
              </div>
              <div className="text-xs text-[#F9F7F2]/60 font-sans">
                {lang === 'ta' ? 'மலைப்பாதை அனுபவம் & பாதுகாப்பு' : 'Ghats Master Precision'}
              </div>
            </div>

            {/* Stat 4: Permits */}
            <div className="md:px-6 last:pr-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <MapPin className="w-4 h-4" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'மாநில அனுமதி' : 'Operating Permit'}
                </span>
              </div>
              <div className="font-serif text-2xl font-bold tracking-tight text-[#F9F7F2]">
                All South India
              </div>
              <div className="text-xs text-[#F9F7F2]/60 font-mono">
                TN • KL • KA • AP • PY
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
