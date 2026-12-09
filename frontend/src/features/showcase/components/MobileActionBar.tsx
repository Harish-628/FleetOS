import React from 'react';
import { downloadGarudaVCard } from '../utils/vcardHelper';
import { ArrowUpRight, UserPlus, Phone, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../../../config/brandConfig';

interface MobileActionBarProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    lang === 'ta'
      ? `வணக்கம்! கருடா டிராவல்ஸ் 23 நபர் ஏசி பஸ் (${BRAND_CONFIG.registrationNumber}) வாடகை விபரம் தேவை.`
      : `Hello Garuda Travels! I would like to inquire about booking the 23-Seater Coach (${BRAND_CONFIG.registrationNumber}).`
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111110]/95 border-t border-[rgba(249,247,242,0.16)] pb-safe md:hidden transition-colors shadow-2xl">
      <div className="h-16 px-3 flex items-center justify-between gap-2">
        {/* Action 1: Direct Call */}
        <a
          href={`tel:${BRAND_CONFIG.conciergePhone}`}
          className="flex-1 h-11 px-2.5 rounded border border-[rgba(249,247,242,0.22)] bg-[#1A1917] active:bg-[#252422] text-[#F9F7F2] text-xs font-sans font-semibold flex items-center justify-center space-x-1.5 transition active:scale-98"
          aria-label={lang === 'ta' ? 'நேரடியாக அழைக்க' : 'Call Owner'}
        >
          <Phone className="w-3.5 h-3.5 text-[#A68246] shrink-0" />
          <span>{lang === 'ta' ? 'அழைக்க' : 'Call'}</span>
        </a>

        {/* Action 2: Direct 1-Tap WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 px-2.5 rounded border border-[#1B3B2B] bg-[#1B3B2B] active:opacity-90 text-white text-xs font-sans font-semibold flex items-center justify-center space-x-1.5 transition active:scale-98"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
        </a>

        {/* Action 3: Request Charter Quote */}
        <button
          onClick={onOpenConcierge}
          className="flex-[1.25] h-11 px-3 rounded bg-[#A68246] active:bg-[#8E6D35] text-[#111110] text-xs font-sans font-bold flex items-center justify-center space-x-1 transition active:scale-98 shadow-sm"
        >
          <span>{lang === 'ta' ? 'முன்பதிவு' : 'Quote'}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </button>

        {/* Action 4: Save Contact (.vcf) */}
        <button
          onClick={downloadGarudaVCard}
          className="h-11 w-11 rounded border border-[rgba(249,247,242,0.22)] bg-[#1A1917] active:bg-[#252422] text-[#A68246] flex items-center justify-center shrink-0 transition"
          title={lang === 'ta' ? 'எண் சேமிக்க (.vcf)' : 'Save Contact Card (.vcf)'}
          aria-label={lang === 'ta' ? 'எண் சேமிக்க' : 'Save Contact'}
        >
          <UserPlus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
