import React, { useState } from 'react';
import { COACH_GALLERY, BRAND_CONFIG } from '../../../config/brandConfig';
import type { CoachGalleryItem } from '../../../config/brandConfig';
import { X, ZoomIn, ArrowRight, Sparkles } from 'lucide-react';

interface CoachGallerySectionProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const CoachGallerySection: React.FC<CoachGallerySectionProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const [lightboxItem, setLightboxItem] = useState<CoachGalleryItem | null>(null);

  return (
    <section id="coach-gallery" className="bg-[#F9F7F2] text-[#111110] py-14 sm:py-20 border-b border-[rgba(17,17,16,0.10)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(17,17,16,0.10)] pb-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'ta' ? 'நேரடி வாகனப் பார்வை' : 'Visual Walkthrough'}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111110]">
              {lang === 'ta' ? 'பஸ்சின் உட்புறம் & வசதிகளைப் பாருங்கள்' : 'Step Inside Your Executive Coach'}
            </h2>
            <p className="text-sm text-[#111110]/70 font-sans">
              {lang === 'ta'
                ? 'சுத்தமான 23 புஷ்-பேக் இருக்கைகள், குளிர்ந்த ஏசி மற்றும் தனி லக்கேஜ் அறை — குடும்பப் பயணத்திற்கு ஏற்ற தரம்.'
                : 'Spotless push-back seating, chilled cabin climate, and dedicated luggage bays engineered for multi-day comfort.'}
            </p>
          </div>

          <div className="text-xs font-mono text-[#111110]/65 shrink-0">
            {lang === 'ta' ? 'பெரிதாக்க படத்தைத் தொடவும்' : 'Tap any photo to inspect'}
          </div>
        </div>

        {/* 3-Card Photo Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {COACH_GALLERY.map((item) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group rounded-lg bg-white border border-[rgba(17,17,16,0.10)] overflow-hidden cursor-pointer hover:border-[#A68246] transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[16/10] bg-[#111110] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={lang === 'ta' ? item.titleTa : item.titleEn}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#111110]/90 text-[#A68246] text-[10px] font-mono font-semibold tracking-wider uppercase border border-[rgba(249,247,242,0.15)]">
                    {lang === 'ta' ? item.badgeTa : item.badgeEn}
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded bg-[#111110]/85 text-[#F9F7F2] flex items-center justify-center border border-[rgba(249,247,242,0.18)] opacity-90 group-hover:bg-[#A68246] group-hover:text-[#111110] transition">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Copy */}
                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-xl font-bold text-[#111110] leading-snug">
                    {lang === 'ta' ? item.titleTa : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111110]/70 font-sans leading-relaxed">
                    {lang === 'ta' ? item.captionTa : item.captionEn}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* High-Conversion Prompt Strip */}
        <div className="p-5 sm:p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.12)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <div className="text-xs font-mono text-[#A68246] uppercase tracking-wider font-semibold">
              {BRAND_CONFIG.registrationNumber} • {lang === 'ta' ? 'உடனடி முன்பதிவு' : 'Direct Owner Booking'}
            </div>
            <div className="font-serif text-lg sm:text-xl font-bold text-[#111110]">
              {lang === 'ta'
                ? 'உங்கள் பயணத் தேதியில் இந்த பஸ் கிடைக்குமா என உடனே சரிபார்க்கவும்'
                : 'Check date availability & get a clear written quote in 2 minutes'}
            </div>
          </div>

          <button
            onClick={onOpenConcierge}
            className="w-full sm:w-auto min-h-[48px] px-6 rounded bg-[#111110] hover:bg-[#A68246] text-[#F9F7F2] hover:text-[#111110] font-sans font-bold text-xs tracking-wide transition flex items-center justify-center space-x-2 shrink-0"
          >
            <span>{lang === 'ta' ? 'வாடகை & தேதி சரிபார்க்க' : 'Check Availability & Price'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#111110] text-[#F9F7F2] rounded-lg border border-[rgba(249,247,242,0.16)] overflow-hidden"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded bg-[#111110]/90 text-white hover:bg-[#A68246] hover:text-[#111110] flex items-center justify-center border border-white/20 transition"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={lightboxItem.imageUrl}
              alt={lang === 'ta' ? lightboxItem.titleTa : lightboxItem.titleEn}
              className="w-full max-h-[70vh] object-contain bg-black"
            />

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[rgba(249,247,242,0.12)]">
              <div>
                <div className="text-[10px] font-mono text-[#A68246] uppercase tracking-wider">
                  {lang === 'ta' ? lightboxItem.badgeTa : lightboxItem.badgeEn}
                </div>
                <div className="font-serif text-lg sm:text-xl font-bold">
                  {lang === 'ta' ? lightboxItem.titleTa : lightboxItem.titleEn}
                </div>
              </div>
              <button
                onClick={() => {
                  setLightboxItem(null);
                  onOpenConcierge();
                }}
                className="min-h-[44px] px-5 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-xs shrink-0"
              >
                {lang === 'ta' ? 'இந்த பஸ்ஸை முன்பதிவு செய்ய' : 'Book This Coach'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
