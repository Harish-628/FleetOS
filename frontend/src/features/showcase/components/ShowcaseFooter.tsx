import React from 'react';
import { GarudaMonogram } from './GarudaMonogram';
import { BRAND_CONFIG } from '../../../config/brandConfig';
import { downloadGarudaVCard } from '../utils/vcardHelper';
import { MapPin, Download, Shield } from 'lucide-react';

interface ShowcaseFooterProps {
  lang: 'en' | 'ta';
  onOpenCrewLogin: () => void;
}

export const ShowcaseFooter: React.FC<ShowcaseFooterProps> = ({
  lang,
  onOpenCrewLogin,
}) => {
  return (
    <footer id="contact" className="bg-[#111110] text-[#F9F7F2] pt-16 pb-28 md:pb-16 border-t border-[rgba(249,247,242,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[rgba(249,247,242,0.10)]">
          {/* Brand Info & Crest */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <GarudaMonogram size={40} color="#A68246" accentColor="#F9F7F2" />
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F7F2]">
                  {lang === 'ta' ? BRAND_CONFIG.brandTitleTamil : BRAND_CONFIG.brandName}
                </div>
                <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase">
                  {lang === 'ta' ? BRAND_CONFIG.vehicleClassTamil : BRAND_CONFIG.vehicleClass} • {BRAND_CONFIG.registrationNumber}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#F9F7F2]/70 font-sans max-w-md leading-relaxed">
              {lang === 'ta'
                ? 'குடும்ப சுற்றுலா, ஆன்மீக யாத்திரைகள் மற்றும் திருமண நிகழ்வுகளுக்கான 23-சீட்டர் பிரீமியம் புஷ்-பேக் சொகுசுப் பேருந்து. நாமக்கல் & திருச்செங்கோட்டில் இருந்து தென்னிந்தியாவின் அனைத்து இடங்களுக்கும் நேரடி சேவை.'
                : 'Premium 23-passenger push-back executive touring coach with full overhead and rear luggage bays. Serving Namakkal, Tiruchengode, and all South India tour destinations.'}
            </p>

            <div className="flex items-center space-x-2 text-xs font-mono text-[#F9F7F2]/60">
              <MapPin className="w-3.5 h-3.5 text-[#A68246] shrink-0" />
              <span>{lang === 'ta' ? BRAND_CONFIG.baseHubsTamil : BRAND_CONFIG.baseHubs}</span>
            </div>
          </div>

          {/* Quick Direct Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold tracking-wider text-[#A68246] uppercase">
              {lang === 'ta' ? 'நேரடி தொடர்பு' : 'Direct Booking'}
            </h4>
            <div className="space-y-2 text-xs font-sans">
              <div>
                <div className="text-[#F9F7F2]/50 text-[10px] font-mono uppercase">{lang === 'ta' ? 'அழைக்க' : 'Phone Line'}</div>
                <a
                  href={`tel:${BRAND_CONFIG.conciergePhone}`}
                  className="font-mono text-sm font-bold text-[#F9F7F2] hover:text-[#A68246] transition tabular-nums"
                >
                  {BRAND_CONFIG.conciergePhoneDisplay}
                </a>
              </div>

              <div>
                <div className="text-[#F9F7F2]/50 text-[10px] font-mono uppercase">WhatsApp</div>
                <a
                  href={`https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-[#25D366] hover:underline"
                >
                  {lang === 'ta' ? 'வாட்ஸ்அப்பில் நேரடியாக பேச →' : 'Chat with Concierge →'}
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={downloadGarudaVCard}
                  className="px-3 py-1.5 rounded border border-[rgba(249,247,242,0.18)] hover:border-[#A68246] text-xs font-sans text-[#F9F7F2] hover:text-[#A68246] transition flex items-center space-x-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#A68246]" />
                  <span>{lang === 'ta' ? 'விசிட்டிங் கார்டு பதிவிறக்கம்' : 'Download Contact (.vcf)'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Operating Credentials */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold tracking-wider text-[#A68246] uppercase">
              {lang === 'ta' ? 'அரசு தகுதி விபரங்கள்' : 'Compliance & Hubs'}
            </h4>
            <div className="space-y-1.5 text-xs text-[#F9F7F2]/75 font-sans">
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B] shrink-0" />
                <span className="font-mono">{lang === 'ta' ? BRAND_CONFIG.operatingPermitsTamil : BRAND_CONFIG.operatingPermits}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B] shrink-0" />
                <span>{lang === 'ta' ? 'RTO வேகக் கட்டுப்பாட்டுக் கருவி பொருத்தப்பட்டது' : 'RTO Speed Governor Regulated'}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B] shrink-0" />
                <span>{lang === 'ta' ? 'முழுமையான சுற்றுலா வாகன காப்பீடு' : 'Commercial Tourist Comprehensive Insurance'}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B3B2B] shrink-0" />
                <span>{lang === 'ta' ? 'உரிமையாளரே இயக்கும் பாதுகாப்பான பயணம்' : 'Owner-Driven Master Chauffeur Standard'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Discreet Crew Portal Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#F9F7F2]/50 font-sans gap-4">
          <div>
            © {BRAND_CONFIG.launchYear} {BRAND_CONFIG.brandName}. All rights reserved. •{' '}
            <span className="font-mono text-[11px]">{BRAND_CONFIG.registrationNumber}</span>
          </div>

          {/* Discreet FleetOS Crew Portal Link */}
          <button
            onClick={onOpenCrewLogin}
            className="flex items-center space-x-1.5 text-[#F9F7F2]/45 hover:text-[#A68246] transition text-[11px] font-mono"
            title="Internal Fleet Operations Login"
          >
            <Shield className="w-3 h-3" />
            <span>{lang === 'ta' ? 'ஓட்டுநர் / நிர்வாகி உள்நுழைவு' : 'FleetOS Crew Portal'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
