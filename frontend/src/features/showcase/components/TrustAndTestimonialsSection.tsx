import React from 'react';
import { PASSENGER_TESTIMONIALS, BRAND_CONFIG } from '../../../config/brandConfig';
import { Star, Quote, CheckCircle2, Phone, MessageCircle, ArrowRight } from 'lucide-react';

interface TrustAndTestimonialsSectionProps {
  lang: 'en' | 'ta';
  onOpenConcierge: () => void;
}

export const TrustAndTestimonialsSection: React.FC<TrustAndTestimonialsSectionProps> = ({
  lang,
  onOpenConcierge,
}) => {
  const steps = [
    {
      num: '01',
      titleTa: 'தேதி & ஊரை அனுப்புங்கள்',
      titleEn: 'Share Your Route & Dates',
      descTa: 'போன், வாட்ஸ்அப் அல்லது முன்பதிவு படிவம் மூலம் செல்லும் ஊர் மற்றும் நாட்களை 30 வினாடிகளில் தெரிவியுங்கள்.',
      descEn: 'Send your destination, travel dates, and group size via WhatsApp, phone, or our 30-second inquiry drawer.',
    },
    {
      num: '02',
      titleTa: 'தெளிவான வாடகை விபரம்',
      titleEn: 'Get a Clear Written Quote',
      descTa: 'நாள் வாடகை, கிலோமீட்டர், டோல் மற்றும் அனுமதி விபரங்களை வெளிப்படையாக எழுத்துப்பூர்வமாகப் பெறுங்கள்.',
      descEn: 'Receive an honest, itemized quotation upfront with zero hidden driver bata or last-minute surprise fees.',
    },
    {
      num: '03',
      titleTa: '15 நிமிடம் முன்பே வருகை',
      titleEn: 'Spotless Coach 15 Mins Early',
      descTa: 'சுத்தம் செய்யப்பட்ட குளிர்ந்த ஏசி பஸ் குறிப்பிட்ட நேரத்திற்கு 15 நிமிடம் முன்பே உங்கள் வீட்டு வாசலில் தயாராக இருக்கும்.',
      descEn: 'Your sanitized, chilled 23-seater coach arrives 15 minutes ahead of schedule at your pickup doorstep.',
    },
  ];

  const whatsappDirectUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
    lang === 'ta'
      ? `வணக்கம்! வினோத் டிராவல்ஸ் 23 நபர் ஏசி பஸ் (${BRAND_CONFIG.registrationNumber}) வாடகை & தேதி விபரம் தேவை.`
      : `Hello Vinoth Travels! I would like to check availability and charter pricing for ${BRAND_CONFIG.registrationNumber}.`
  )}`;

  return (
    <section className="bg-[#F9F7F2] text-[#111110] py-14 sm:py-20 border-b border-[rgba(17,17,16,0.10)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: 3-Step Effortless Booking Strip */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A68246]" />
              <span>{lang === 'ta' ? 'எளிய முன்பதிவு முறை' : 'Effortless Charter Process'}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#111110]">
              {lang === 'ta' ? '3 எளிய படிகளில் உங்கள் பயணத்தை உறுதி செய்யுங்கள்' : 'Book Your Group Journey in 3 Simple Steps'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[rgba(17,17,16,0.08)] pb-3">
                  <span className="font-mono text-xl font-bold text-[#A68246] tabular-nums">{step.num}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#1B3B2B]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#111110]">
                  {lang === 'ta' ? step.titleTa : step.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#111110]/70 font-sans leading-relaxed">
                  {lang === 'ta' ? step.descTa : step.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Verified Family & Organizers Testimonials */}
        <div className="space-y-8 pt-6 border-t border-[rgba(17,17,16,0.10)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
                <Star className="w-3.5 h-3.5 fill-[#A68246]" />
                <span>{lang === 'ta' ? 'பயணிகளின் அனுபவங்கள்' : 'Trusted Across Tamil Nadu'}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#111110]">
                {lang === 'ta' ? 'எங்கள் பயணத்தில் மகிழ்ந்த குடும்பங்கள்' : 'Why Families & Organizers Rebook With Us'}
              </h2>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded bg-white border border-[rgba(17,17,16,0.12)] text-xs font-mono text-[#111110] shrink-0">
              <span className="text-[#A68246] font-bold">4.9 / 5.0</span>
              <span className="text-[#111110]/40">|</span>
              <span>{lang === 'ta' ? 'நாமக்கல் & திருச்செங்கோடு' : 'Namakkal & Tiruchengode'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PASSENGER_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-lg bg-white border border-[rgba(17,17,16,0.10)] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-0.5 text-[#A68246]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-[#A68246]" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#111110]/20" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#111110]/80 font-sans leading-relaxed">
                    “{lang === 'ta' ? item.quoteTa : item.quoteEn}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[rgba(17,17,16,0.08)] space-y-0.5">
                  <div className="font-serif text-base font-bold text-[#111110]">
                    {lang === 'ta' ? item.nameTa : item.nameEn}
                  </div>
                  <div className="text-[11px] font-mono text-[#111110]/60 flex items-center justify-between gap-2">
                    <span>{lang === 'ta' ? item.locationTa : item.locationEn}</span>
                    <span className="text-[#A68246] font-medium truncate">
                      {lang === 'ta' ? item.tripTa : item.tripEn}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Final High-Conversion Obsidian Call-To-Action Card */}
        <div className="p-6 sm:p-10 rounded-lg bg-[#111110] text-[#F9F7F2] border border-[rgba(166,130,70,0.4)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase">
              {BRAND_CONFIG.brandName} • {BRAND_CONFIG.registrationNumber}
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
              {lang === 'ta'
                ? 'அடுத்த சுற்றுலா அல்லது விசேஷப் பயணத்தைத் திட்டமிடுகிறீர்களா?'
                : 'Planning a Family Tour, Temple Yatra, or Wedding?'}
            </h3>
            <p className="text-xs sm:text-sm text-[#F9F7F2]/75 font-sans leading-relaxed">
              {lang === 'ta'
                ? 'நல்ல முகூர்த்த நாட்கள் மற்றும் விடுமுறை தேதிகள் விரைவில் முன்பதிவாகிவிடும். இப்போதே உங்கள் தேதியை உறுதி செய்யுங்கள்.'
                : 'Auspicious muhurtham dates and weekend holiday slots fill quickly. Lock in your preferred travel dates directly with the owner.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={onOpenConcierge}
              className="min-h-[50px] px-6 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-sm flex items-center justify-center space-x-2 transition active:scale-98"
            >
              <span>{lang === 'ta' ? 'பஸ் முன்பதிவு செய்ய' : 'Reserve Your Dates'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-5 rounded bg-[#1B3B2B] hover:opacity-90 text-white font-sans font-semibold text-sm flex items-center justify-center space-x-2 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
            </a>

            <a
              href={`tel:${BRAND_CONFIG.conciergePhone}`}
              className="min-h-[50px] px-5 rounded border border-[rgba(249,247,242,0.22)] hover:border-[#A68246] text-[#F9F7F2] font-mono text-sm flex items-center justify-center space-x-2 transition"
            >
              <Phone className="w-4 h-4 text-[#A68246]" />
              <span className="tabular-nums">{BRAND_CONFIG.conciergePhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
