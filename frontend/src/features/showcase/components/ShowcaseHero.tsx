import React from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { ShieldCheck, MessageCircle, ArrowRight, MapPin, Users, Luggage, Phone, Star } from 'lucide-react';

interface ShowcaseHeroProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const ShowcaseHero: React.FC<ShowcaseHeroProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const whatsappBookingUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    lang === 'ta'
      ? `வணக்கம்! கருடா டிராவல்ஸ் 23 நபர் சொகுசு ஏசி பஸ் (${BRAND_CONFIG.registrationNumber}) வாடகை & முன்பதிவு விபரம் தேவை.`
      : `Hello Garuda Travels! I would like to inquire about booking the 23-Seater Executive Coach (${BRAND_CONFIG.registrationNumber}) from ${BRAND_CONFIG.baseHubs}.`
  )}`;

  return (
    <section className="relative bg-[#111110] text-[#F9F7F2] pt-8 pb-12 sm:pt-16 sm:pb-20 border-b border-[rgba(249,247,242,0.12)] overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,rgba(166,130,70,0.14)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7 Cols: Headline, Trust & Conversion CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Eyebrow Launch + Trust Rating */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-wider text-[#A68246] uppercase">
                <span className="w-2 h-2 rounded-full bg-[#A68246] animate-pulse shrink-0" />
                <span>
                  {lang === 'ta'
                    ? 'புதிய அறிமுகம் • நாமக்கல் & திருச்செங்கோடு'
                    : 'Official Launch • Namakkal & Tiruchengode'}
                </span>
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded bg-[#1B3B2B] text-emerald-200 text-[11px] font-mono border border-emerald-800/60">
                <Star className="w-3 h-3 fill-[#A68246] text-[#A68246]" />
                <span>{lang === 'ta' ? '4.9★ குடும்பப் பயண நம்பிக்கை' : '4.9★ Family & Yatra Rated'}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-[29px] leading-[1.2] sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#F9F7F2] sm:leading-[1.08]">
              {lang === 'ta' ? (
                <>
                  குடும்பம் மற்றும் குழுப் பயணத்திற்கு{' '}
                  <span className="text-[#A68246] italic font-serif">முதல் தர சொகுசு</span> பஸ் பயணம்.
                </>
              ) : (
                <>
                  Private Group Travel,{' '}
                  <span className="text-[#A68246] italic font-serif">Elevated to First Class.</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#F9F7F2]/80 font-sans max-w-2xl leading-relaxed">
              {lang === 'ta'
                ? '23 பேர் வசதியாக சாய்ந்து அமரும் புஷ்-பேக் ஏசி இருக்கைகள், பைகளை வைக்க தனி லக்கேஜ் அறைகள் மற்றும் உரிமையாளரே ஓட்டும் பாதுகாப்பான தென்னிந்திய சுற்றுலா சேவை.'
                : 'Bespoke 23-passenger executive push-back seating, heavy-duty dedicated luggage carriers keeping cabin aisles 100% clear, and trusted owner-chauffeur precision across South India.'}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                onClick={onOpenConcierge}
                className="min-h-[50px] px-6 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-sm tracking-wide transition active:scale-98 flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>{lang === 'ta' ? 'பஸ் வாடகை & முன்பதிவு கேட்க' : 'Request Charter Quote'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
                <a
                  href={`tel:${BRAND_CONFIG.conciergePhone}`}
                  className="min-h-[50px] px-4 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#A68246] text-[#F9F7F2] font-sans font-semibold text-sm transition flex items-center justify-center space-x-2 sm:hidden"
                >
                  <Phone className="w-4 h-4 text-[#A68246]" />
                  <span>{lang === 'ta' ? 'நேரடியாக பேச' : 'Call Now'}</span>
                </a>

                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] px-4 sm:px-5 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#25D366] bg-[#1A1917] text-[#F9F7F2] hover:text-[#25D366] font-sans font-semibold text-sm transition flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
                </a>
              </div>

              <a
                href="#coach-gallery"
                className="min-h-[42px] px-3 text-[#F9F7F2]/75 hover:text-[#A68246] font-sans text-xs flex items-center justify-center space-x-1 transition underline sm:no-underline"
              >
                <span>{lang === 'ta' ? 'பஸ் புகைப்படங்களை பார்க்க' : 'View Coach Gallery'}</span>
                <span>↓</span>
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Featured Coach Showcase Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-[rgba(166,130,70,0.45)] bg-[#1A1917] relative group">
              <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden relative">
                <img
                  src="/images/coach-exterior.jpg"
                  alt={`${BRAND_CONFIG.brandName} - ${BRAND_CONFIG.vehicleClass}`}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
                {/* Subtle Bottom Gradient for Caption Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-transparent to-transparent opacity-85" />

                {/* Top Registration Plate Overlay */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#111110]/90 border border-[#A68246]/50 text-[11px] font-mono font-bold text-[#A68246] tracking-wider tabular-nums">
                  {BRAND_CONFIG.registrationNumber}
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#A68246]">
                      {lang === 'ta' ? '23 நபர் சொகுசு ஏசி பஸ்' : '23-Seater Executive Coach'}
                    </div>
                    <div className="text-xs sm:text-sm font-sans font-semibold text-[#F9F7F2]">
                      {lang === 'ta' ? 'மலைப்பாதை & நெடுஞ்சாலைக்கு ஏற்றது' : 'Ghats & All-South Highway Ready'}
                    </div>
                  </div>
                  <a
                    href="#coach-gallery"
                    className="px-2.5 py-1.5 rounded bg-[#F9F7F2] text-[#111110] text-[11px] font-sans font-bold shrink-0 hover:bg-[#A68246] transition"
                  >
                    {lang === 'ta' ? 'உட்புறம் பார்க்க →' : 'Inside View →'}
                  </a>
                </div>
              </div>
            </div>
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
