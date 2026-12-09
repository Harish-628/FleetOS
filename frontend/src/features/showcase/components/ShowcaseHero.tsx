import React from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { ShieldCheck, MessageCircle, ArrowRight, MapPin, Users, Luggage, Phone } from 'lucide-react';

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
    <section className="relative bg-[#111110] text-[#F9F7F2] pt-8 pb-12 sm:pt-20 sm:pb-24 border-b border-[rgba(249,247,242,0.12)] overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,rgba(166,130,70,0.14)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Launch Banner */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono tracking-wider text-[#A68246] uppercase mb-4 sm:mb-6 animate-editorial-reveal">
          <span className="w-2 h-2 rounded-full bg-[#A68246] animate-pulse shrink-0" />
          <span>
            {lang === 'ta'
              ? 'புதிய அறிமுகம் • நாமக்கல் & திருச்செங்கோடு'
              : 'Official Launch • Namakkal & Tiruchengode'}
          </span>
          <span className="text-[#F9F7F2]/30">•</span>
          <span className="text-[#F9F7F2]/80 tabular-nums font-bold">{BRAND_CONFIG.registrationNumber}</span>
        </div>

        {/* Main Headline */}
        <div className="max-w-4xl space-y-5 sm:space-y-6">
          <h1 className="font-serif text-[28px] leading-[1.2] sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F9F7F2] sm:leading-[1.08]">
            {lang === 'ta' ? (
              <>
                குடும்பம் மற்றும் குழுப் பயணத்திற்கு <br className="hidden sm:inline" />
                <span className="text-[#A68246] italic font-serif">முதல் தர சொகுசு</span> பஸ் பயணம்.
              </>
            ) : (
              <>
                Private Group Travel, <br />
                <span className="text-[#A68246] italic font-serif">Elevated to First Class.</span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-lg text-[#F9F7F2]/80 font-sans max-w-2xl leading-relaxed">
            {lang === 'ta'
              ? '23 பேர் வசதியாக சாய்ந்து அமரும் புஷ்-பேக் ஏசி இருக்கைகள், பைகளை வைக்க தனி லக்கேஜ் அறைகள் மற்றும் உரிமையாளரே ஓட்டும் பாதுகாப்பான தென்னிந்திய சுற்றுலா சேவை.'
              : 'Bespoke 23-passenger executive push-back seating, heavy-duty dedicated luggage carriers keeping cabin aisles 100% clear, and trusted owner-chauffeur precision across Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh.'}
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4 pt-2">
            <button
              onClick={onOpenConcierge}
              className="min-h-[48px] px-6 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-sm tracking-wide transition active:scale-98 flex items-center justify-center space-x-2 shadow-sm"
            >
              <span>{lang === 'ta' ? 'பஸ் வாடகை & முன்பதிவு கேட்க' : 'Request Charter Quote'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-4">
              <a
                href={`tel:${BRAND_CONFIG.conciergePhone}`}
                className="min-h-[48px] px-4 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#A68246] text-[#F9F7F2] font-sans font-semibold text-sm transition flex items-center justify-center space-x-2 sm:hidden"
              >
                <Phone className="w-4 h-4 text-[#A68246]" />
                <span>{lang === 'ta' ? 'நேரடியாக பேச' : 'Call Now'}</span>
              </a>

              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 sm:px-5 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#25D366] text-[#F9F7F2] hover:text-[#25D366] font-sans font-semibold text-sm transition flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp Concierge'}</span>
              </a>
            </div>

            <a
              href="#the-coach"
              className="min-h-[44px] px-4 text-[#F9F7F2]/75 hover:text-[#F9F7F2] font-sans text-xs flex items-center justify-center space-x-1 transition underline sm:no-underline"
            >
              <span>{lang === 'ta' ? 'பஸ் வசதிகள் & இருக்கைகளை பார்க்க' : 'Explore Coach Specs'}</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* Crisp Specification Strip (Separated by 1px Hairlines) */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[rgba(249,247,242,0.12)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-0 md:divide-x md:divide-[rgba(249,247,242,0.12)]">
            {/* Stat 1: Seating */}
            <div className="p-3 rounded bg-[#1A1917] sm:bg-transparent sm:p-0 md:px-6 first:md:pl-0 border border-[rgba(249,247,242,0.08)] sm:border-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <Users className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'இருக்கைகள்' : 'Capacity'}
                </span>
              </div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F7F2]">
                23 {lang === 'ta' ? 'நபர்கள்' : 'Passengers'}
              </div>
              <div className="text-xs text-[#F9F7F2]/65 font-sans">
                {lang === 'ta' ? 'சாயும் புஷ்-பேக் இருக்கைகள்' : 'Executive Push-Back Seating'}
              </div>
            </div>

            {/* Stat 2: Luggage */}
            <div className="p-3 rounded bg-[#1A1917] sm:bg-transparent sm:p-0 md:px-6 border border-[rgba(249,247,242,0.08)] sm:border-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <Luggage className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'லக்கேஜ் வசதி' : 'Luggage Bays'}
                </span>
              </div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F7F2]">
                {lang === 'ta' ? 'தனி லக்கேஜ் அறை' : 'Dedicated Bays'}
              </div>
              <div className="text-xs text-[#F9F7F2]/65 font-sans">
                {lang === 'ta' ? 'உட்புற ரேக் + பின்புற அறை' : 'Overhead Racks & Rear Hold'}
              </div>
            </div>

            {/* Stat 3: Chauffeur Standard */}
            <div className="p-3 rounded bg-[#1A1917] sm:bg-transparent sm:p-0 md:px-6 border border-[rgba(249,247,242,0.08)] sm:border-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'ஓட்டுநர் பொறுப்பு' : 'Chauffeur Standard'}
                </span>
              </div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F7F2]">
                {lang === 'ta' ? 'உரிமையாளரே ஓட்டுநர்' : 'Owner-Operated'}
              </div>
              <div className="text-xs text-[#F9F7F2]/65 font-sans">
                {lang === 'ta' ? 'மலைப்பாதை அனுபவம் & பாதுகாப்பு' : 'Ghats Master Precision'}
              </div>
            </div>

            {/* Stat 4: Permits */}
            <div className="p-3 rounded bg-[#1A1917] sm:bg-transparent sm:p-0 md:px-6 last:md:pr-0 border border-[rgba(249,247,242,0.08)] sm:border-0 space-y-1">
              <div className="flex items-center space-x-1.5 text-[#A68246]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-mono tracking-wider uppercase">
                  {lang === 'ta' ? 'மாநில அனுமதி' : 'Operating Permit'}
                </span>
              </div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F7F2]">
                {lang === 'ta' ? 'தென்னிந்தியா முழுவதும்' : 'All South India'}
              </div>
              <div className="text-xs text-[#F9F7F2]/65 font-mono">
                TN • KL • KA • AP • PY
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
