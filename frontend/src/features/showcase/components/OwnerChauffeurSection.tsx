import React from 'react';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { Clock, FileCheck2, Mountain, CheckCircle2 } from 'lucide-react';

interface OwnerChauffeurSectionProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const OwnerChauffeurSection: React.FC<OwnerChauffeurSectionProps> = ({
  lang,
  onOpenConcierge,
}) => {
  return (
    <section id="chauffeur-standard" className="bg-[#F9F7F2] text-[#111110] py-16 sm:py-24 border-b border-[rgba(17,17,16,0.10)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2 border-b border-[rgba(17,17,16,0.10)] pb-6">
          <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A68246]" />
            <span>{lang === 'ta' ? 'உரிமையாளரின் உறுதிமொழி' : 'The Owner-Chauffeur Promise'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#111110]">
            {lang === 'ta' ? 'ஓட்டுனர் நம்பகத்தன்மை & பாதுகாப்பு' : 'Owner-Driven Precision & Accountability'}
          </h2>
          <p className="text-sm text-[#111110]/70 font-sans">
            {lang === 'ta'
              ? 'வாடகை ஓட்டுனர்கள் இன்றி, வாகனத்தின் உரிமையாளரே நேரடியாக இயக்கும் உயர்தர பாதுகாப்பு மற்றும் நேர்மையான சேவை.'
              : 'Direct owner-chauffeur operations ensure no hired middle-tier compromises, strict punctuality, and verified passenger safety.'}
          </p>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Core Trust Pillars */}
          <div className="space-y-4">
            {/* Pillar 1: Ghat Road Master */}
            <div className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] space-y-3 shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-md bg-[#111110] text-[#A68246] flex items-center justify-center shrink-0">
                  <Mountain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#111110]">
                    {lang === 'ta' ? 'மலைப்பாதை ஓட்டுனர் அனுபவம்' : 'Ghat Road Master Precision'}
                  </h3>
                  <span className="text-xs text-[#A68246] font-mono">
                    {lang === 'ta'
                      ? 'மூணார் • வால்பாறை • கொல்லிமலை • சபரிமலை'
                      : 'Munnar • Valparai • Kolli Hills • Sabarimala'}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#111110]/75 font-sans leading-relaxed">
                {lang === 'ta'
                  ? 'கடினமான கொண்டை ஊசி வளைவுகள் மற்றும் மழைக்கால மலைப்பாதைகளில் பல வருட நிபுணத்துவம். பயணிகளுக்கு தலைசுற்றல் அல்லது பதற்றமின்றி சீரான ஓட்டுதல் உறுதி செய்யப்படுகிறது.'
                  : 'Extensive multi-year driving pedigree across challenging hairpin switchbacks and steep mountain terrains with controlled downhill gearing and zero passenger nausea.'}
              </p>
            </div>

            {/* Pillar 2: Transparent Billing */}
            <div className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] space-y-3 shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-md bg-[#111110] text-[#A68246] flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#111110]">
                    {lang === 'ta' ? 'வெளிப்படையான கட்டண முறை' : 'Transparent, Surprises-Free Billing'}
                  </h3>
                  <span className="text-xs text-[#A68246] font-mono">
                    {lang === 'ta'
                      ? 'மறைமுக கட்டணம் இல்லை • தெளிவான விலை'
                      : 'Zero Hidden Bata • Written Quotation'}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#111110]/75 font-sans leading-relaxed">
                {lang === 'ta'
                  ? 'பயணத் திட்டத்தின் தொடக்கத்திலேயே தூய்மையான, தெளிவான கட்டண விவரம். திடீர் கூடுதல் ஓட்டுனர் படா அல்லது மறைமுக கட்டணங்கள் எதுவும் கிடையாது.'
                  : 'All charter terms, state permits, toll estimates, and driver allowance are documented clearly upfront before the trip begins. Absolute integrity on every kilometer.'}
              </p>
            </div>

            {/* Pillar 3: Dawn Punctuality & Sanitation */}
            <div className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] space-y-3 shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-md bg-[#111110] text-[#A68246] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#111110]">
                    {lang === 'ta' ? 'அதிகாலை நேரந்தவறாமை & தூய்மை' : 'Dawn Punctuality & Sanitized Cabin'}
                  </h3>
                  <span className="text-xs text-[#A68246] font-mono">
                    {lang === 'ta'
                      ? 'சரியான நேரத்திற்கு 15 நிமிடம் முன்பே'
                      : 'Always 15 Mins Early at Doorstep'}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#111110]/75 font-sans leading-relaxed">
                {lang === 'ta'
                  ? 'குறிப்பிட்ட நேரத்திற்கு 15 நிமிடங்கள் முன்பே வாகனம் உங்கள் வீட்டு வாசலில் தயாராக இருக்கும். ஒவ்வொரு பயணத்திற்கு முன்பும் முழுமையாக சுத்தம் செய்யப்பட்டு வழங்கப்படும்.'
                  : 'Coach arrives at your designated pickup point 15 minutes before scheduled departure with vacuumed interiors, fresh headrest linens, and chilled air conditioning.'}
              </p>
            </div>
          </div>

          {/* Right Column: Fleet Verification & Direct Contact Card */}
          <div className="space-y-6">
            <div className="p-8 rounded-lg bg-[#111110] text-[#F9F7F2] space-y-6 border border-[rgba(249,247,242,0.12)]">
              <div className="flex items-center justify-between border-b border-[rgba(249,247,242,0.12)] pb-4">
                <span className="text-xs font-mono text-[#A68246] uppercase tracking-wider">
                  {lang === 'ta' ? 'வாகன சரிபார்ப்பு சான்றிதழ்' : 'Verified Fleet Profile'}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#1B3B2B] text-emerald-300 font-mono text-[10px] font-bold">
                  {lang === 'ta' ? '100% சரிபார்க்கப்பட்டது' : 'VERIFIED 100%'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono gap-2">
                  <span className="text-[#F9F7F2]/60 shrink-0">{lang === 'ta' ? 'வாகன எண்' : 'Registration No.'}</span>
                  <span className="text-sm font-bold text-[#F9F7F2] tabular-nums text-right">{BRAND_CONFIG.registrationNumber}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono gap-2">
                  <span className="text-[#F9F7F2]/60 shrink-0">{lang === 'ta' ? 'வாகன வகை' : 'Vehicle Class'}</span>
                  <span className="text-[#F9F7F2] font-semibold text-right">
                    {lang === 'ta' ? BRAND_CONFIG.vehicleClassTamil : BRAND_CONFIG.vehicleClass}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono gap-2">
                  <span className="text-[#F9F7F2]/60 shrink-0">{lang === 'ta' ? 'மையம்' : 'Operating Hubs'}</span>
                  <span className="text-[#F9F7F2] text-right">
                    {lang === 'ta' ? BRAND_CONFIG.baseHubsTamil : BRAND_CONFIG.baseHubs}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono gap-2">
                  <span className="text-[#F9F7F2]/60 shrink-0">{lang === 'ta' ? 'அனுமதி' : 'Inter-State Permit'}</span>
                  <span className="text-[#A68246] font-bold text-right">
                    {lang === 'ta' ? BRAND_CONFIG.operatingPermitsTamil : BRAND_CONFIG.operatingPermits}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono gap-2">
                  <span className="text-[#F9F7F2]/60 shrink-0">{lang === 'ta' ? 'உரிமையாளர் எண்' : 'Owner Direct Mobile'}</span>
                  <a href={`tel:${BRAND_CONFIG.conciergePhone}`} className="text-[#A68246] font-bold underline tabular-nums text-right">
                    {BRAND_CONFIG.conciergePhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(249,247,242,0.12)] space-y-3">
                <div className="flex items-center space-x-2 text-xs text-[#F9F7F2]/80 font-sans">
                  <CheckCircle2 className="w-4 h-4 text-[#A68246] shrink-0" />
                  <span>
                    {lang === 'ta'
                      ? 'அனைத்து ஆவணங்களும் (FC, இன்சூரன்ஸ், பெர்மிட்) நடப்பில் உள்ளன.'
                      : 'All fitness, commercial insurance, and inter-state permits are 100% active.'}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-[#F9F7F2]/80 font-sans">
                  <CheckCircle2 className="w-4 h-4 text-[#A68246] shrink-0" />
                  <span>
                    {lang === 'ta'
                      ? 'நிறுவன அல்லது குடும்ப பயண ஒருங்கிணைப்பாளர்களுக்கு 24/7 நேரடி உதவி.'
                      : '24/7 direct owner phone line for group tour organizers.'}
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenConcierge}
                className="w-full h-11 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs tracking-wide transition active:scale-98"
              >
                {lang === 'ta' ? 'உரிமையாளரிடம் நேரடியாக பேச' : 'Speak Directly with Owner-Chauffeur'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
