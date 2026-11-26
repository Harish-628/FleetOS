import React from 'react';
import { downloadGarudaVCard } from '../utils/vcardHelper';
import { ArrowUpRight, UserPlus, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../../../config/brandConfig';

interface MobileActionBarProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  lang,
  onOpenConcierge,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111110]/95 border-t border-[rgba(249,247,242,0.14)] pb-safe md:hidden transition-colors shadow-2xl">
      <div className="h-16 px-4 flex items-center justify-between gap-2.5">
        {/* Action 1: Save Contact (Downloads .vcf) */}
        <button
          onClick={downloadGarudaVCard}
          className="flex-1 h-11 px-3 rounded border border-[rgba(249,247,242,0.22)] bg-[#1A1917] active:bg-[#252422] text-[#F9F7F2] text-xs font-sans font-semibold flex items-center justify-center space-x-1.5 transition active:scale-98"
          title="Save Garuda Travels contact card (.vcf) to phone"
        >
          <UserPlus className="w-3.5 h-3.5 text-[#A68246]" />
          <span>{lang === 'ta' ? 'எண் சேமிக்க' : 'Save Contact'}</span>
        </button>

        {/* Action 2: Request Charter Quote */}
        <button
          onClick={onOpenConcierge}
          className="flex-[1.4] h-11 px-3 rounded bg-[#A68246] active:bg-[#8E6D35] text-[#111110] text-xs font-sans font-bold flex items-center justify-center space-x-1.5 transition active:scale-98 shadow-sm"
        >
          <span>{lang === 'ta' ? 'முன்பதிவு செய்ய' : 'Charter Quote'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {/* Quick Phone Call Icon */}
        <a
          href={`tel:${BRAND_CONFIG.conciergePhone}`}
          className="h-11 w-11 rounded border border-[rgba(249,247,242,0.22)] bg-[#1A1917] active:bg-[#252422] text-[#A68246] flex items-center justify-center shrink-0 transition"
          aria-label="Call concierge"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
