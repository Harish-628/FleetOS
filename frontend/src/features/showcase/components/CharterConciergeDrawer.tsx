import React, { useState, useEffect } from 'react';
import { BRAND_CONFIG, QUICK_DESTINATIONS } from '../../../config/brandConfig';
import type { CircuitItem } from '../../../config/brandConfig';
import { X, Copy, Check, MessageCircle, MapPin, Phone, User } from 'lucide-react';

interface CharterConciergeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ta';
  preSelectedCircuit?: CircuitItem | null;
}

export const CharterConciergeDrawer: React.FC<CharterConciergeDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  preSelectedCircuit,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tripCategory, setTripCategory] = useState<'family' | 'temple' | 'wedding' | 'corporate' | 'custom'>(() => {
    if (preSelectedCircuit?.category === 'kerala') return 'family';
    if (preSelectedCircuit?.category === 'temple') return 'temple';
    if (preSelectedCircuit?.category === 'corporate') return 'wedding';
    return 'family';
  });
  const [departureDate, setDepartureDate] = useState('');
  const [durationDays, setDurationDays] = useState(preSelectedCircuit ? String(preSelectedCircuit.recommendedDays) : '3');
  const [pickupCity, setPickupCity] = useState(
    lang === 'ta' ? 'நாமக்கல் / திருச்செங்கோடு' : 'Namakkal / Tiruchengode'
  );
  const [destination, setDestination] = useState(
    preSelectedCircuit ? (lang === 'ta' ? preSelectedCircuit.titleTa : preSelectedCircuit.titleEn) : ''
  );
  const [groupSize, setGroupSize] = useState('20');
  const [notes, setNotes] = useState('');

  const [submittedRefCode, setSubmittedRefCode] = useState<string | null>(null);
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    if (preSelectedCircuit) {
      if (preSelectedCircuit.category === 'kerala') setTripCategory('family');
      else if (preSelectedCircuit.category === 'temple') setTripCategory('temple');
      else if (preSelectedCircuit.category === 'corporate') setTripCategory('wedding');
      setDurationDays(String(preSelectedCircuit.recommendedDays));
      setDestination(lang === 'ta' ? preSelectedCircuit.titleTa : preSelectedCircuit.titleEn);
    }
  }, [preSelectedCircuit, lang]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Generate unique inquiry reference code, e.g. GRD-2026-784
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const refCode = `GRD-${BRAND_CONFIG.launchYear}-${randomSuffix}`;
    setSubmittedRefCode(refCode);

    // Format WhatsApp Message
    const categoryLabels: Record<string, string> = {
      family: 'Family Vacation / Hill Station',
      temple: 'Sacred Temple Yatra / Pilgrimage',
      wedding: 'Wedding Entourage / Guest Shuttle',
      corporate: 'Corporate Retreat / Group Outing',
      custom: 'Custom Tour Circuit',
    };

    const messageLines = [
      `*VINOTH TRAVELS VIP CHARTER INQUIRY*`,
      `*Reference Code:* #${refCode}`,
      `*Vehicle:* ${BRAND_CONFIG.vehicleClass} (${BRAND_CONFIG.registrationNumber})`,
      `-----------------------------`,
      `*Guest Name:* ${customerName}`,
      `*Mobile / WhatsApp:* ${customerPhone}`,
      `*Trip Category:* ${categoryLabels[tripCategory] || tripCategory}`,
      `*Pickup Hub:* ${pickupCity}`,
      `*Destination:* ${destination}`,
      `*Departure Date:* ${departureDate || 'To be decided'}`,
      `*Duration:* ${durationDays} Days`,
      `*Group Size:* ${groupSize} Passengers (Max 23)`,
      notes ? `*Special Notes:* ${notes}` : '',
      `-----------------------------`,
      `_Sent via Vinoth Travels Online Concierge (${BRAND_CONFIG.baseHubs})_`,
    ].filter(Boolean);

    const fullMessage = messageLines.join('\n');
    const whatsappUrl = `https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(fullMessage)}`;

    // Open WhatsApp in new tab/app
    window.open(whatsappUrl, '_blank');
  };

  const handleCopySummary = () => {
    if (!submittedRefCode) return;
    const textToCopy = [
      `Vinoth Travels Charter Booking Reference: #${submittedRefCode}`,
      `Name: ${customerName}`,
      `Phone: ${customerPhone}`,
      `Destination: ${destination}`,
      `Duration: ${durationDays} Days`,
      `Pickup: ${pickupCity}`,
      `Coach: ${BRAND_CONFIG.vehicleClass} (${BRAND_CONFIG.registrationNumber})`,
    ].join('\n');

    navigator.clipboard.writeText(textToCopy);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white text-[#111110] rounded-t-2xl sm:rounded-xl shadow-2xl border border-[rgba(17,17,16,0.12)] max-h-[92vh] flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-4 bg-[#111110] text-[#F9F7F2] flex items-center justify-between border-b border-[rgba(249,247,242,0.12)]">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono tracking-widest text-[#A68246] uppercase">
              {lang === 'ta' ? 'பயண முன்பதிவு' : 'VIP Charter Concierge'}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
              {lang === 'ta' ? 'பஸ் வாடகை & முன்பதிவு விபரம்' : 'Request Private Charter Quote'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-white/10 text-[#F9F7F2]/70 hover:text-white transition"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* 1-Tap Direct Call / WhatsApp Strip for Zero-Typing Users */}
          {!submittedRefCode && (
            <div className="p-3 rounded-lg bg-[#F9F7F2] border border-[rgba(17,17,16,0.12)] space-y-2">
              <div className="text-xs font-sans font-semibold text-[#111110]/80">
                {lang === 'ta'
                  ? 'டைப் செய்ய சிரமமா? நேரடியாக பேச அல்லது மெசேஜ் அனுப்ப:'
                  : 'Prefer speaking directly? Tap to call or message:'}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${BRAND_CONFIG.conciergePhone}`}
                  className="h-11 rounded bg-[#111110] text-[#F9F7F2] text-xs font-sans font-bold flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A68246]" />
                  <span>{lang === 'ta' ? 'நேரடியாக பேச' : 'Call Owner'}</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND_CONFIG.conciergeWhatsApp}?text=${encodeURIComponent(
                    lang === 'ta'
                      ? `வணக்கம்! வினோத் டிராவல்ஸ் 23 நபர் ஏசி பஸ் (${BRAND_CONFIG.registrationNumber}) வாடகை விபரம் தேவை.`
                      : `Hello Vinoth Travels! I need charter details for the 23-Seater Coach (${BRAND_CONFIG.registrationNumber}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 rounded bg-[#1B3B2B] text-white text-xs font-sans font-bold flex items-center justify-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{lang === 'ta' ? 'நேரடி வாட்ஸ்அப்' : 'Direct WhatsApp'}</span>
                </a>
              </div>
            </div>
          )}
          {submittedRefCode ? (
            /* Success Confirmation Screen */
            <div className="text-center py-6 space-y-5 animate-editorial-reveal">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto text-2xl">
                ✓
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-[#A68246] tracking-wider uppercase">
                  {lang === 'ta' ? 'முன்பதிவு குறிப்பு எண்' : 'Charter Inquiry Registered'}
                </span>
                <div className="font-mono text-2xl font-bold text-[#111110] tracking-widest">
                  #{submittedRefCode}
                </div>
                <p className="text-xs text-[#111110]/70 font-sans max-w-md mx-auto pt-1">
                  {lang === 'ta'
                    ? 'உங்கள் பயண விபரங்கள் வாட்ஸ்அப் மூலம் உரிமையாளருக்கு அனுப்பப்பட்டுள்ளன. உடனடி உறுதிப்படுத்தல் மற்றும் கட்டண விபரங்களை பெறுங்கள்.'
                    : 'Your charter request has been routed to our owner-chauffeur via WhatsApp. We will confirm date availability and provide your written quotation shortly.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                <button
                  onClick={handleCopySummary}
                  className="w-full sm:w-auto h-11 px-5 rounded border border-[rgba(17,17,16,0.2)] hover:border-[#111110] text-xs font-sans font-semibold flex items-center justify-center space-x-2 transition"
                >
                  {hasCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>{lang === 'ta' ? 'நகலெடுக்கப்பட்டது!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{lang === 'ta' ? 'விபரங்களை நகலெடுக்க' : 'Copy Inquiry Summary'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setSubmittedRefCode(null);
                    onClose();
                  }}
                  className="w-full sm:w-auto h-11 px-6 rounded bg-[#111110] hover:bg-[#2B2A27] text-white text-xs font-sans font-bold transition"
                >
                  {lang === 'ta' ? 'முடிந்தது' : 'Done & Return'}
                </button>
              </div>
            </div>
          ) : (
            /* Booking Inquiry Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Preselected Circuit Badge if present */}
              {preSelectedCircuit && (
                <div className="p-3 rounded-md bg-[#F9F7F2] border border-[#A68246]/40 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A68246] font-semibold">
                    ★ {lang === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட வழித்தடம்:' : 'Selected Route:'} {preSelectedCircuit.titleEn}
                  </span>
                  <span className="text-[#111110]/60 tabular-nums">{preSelectedCircuit.duration}</span>
                </div>
              )}

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'உங்கள் பெயர்' : 'Full Name'} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#111110]/40 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={lang === 'ta' ? 'பெயர் உள்ளிடவும்' : 'e.g. Ramesh Kumar'}
                      className="w-full h-12 pl-9 pr-3 rounded border border-[rgba(17,17,16,0.18)] text-base font-sans text-[#111110] focus:outline-none focus:border-[#A68246]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'மொபைல் / வாட்ஸ்அப்' : 'WhatsApp Number'} *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#111110]/40 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="w-full h-12 pl-9 pr-3 rounded border border-[rgba(17,17,16,0.18)] text-base font-mono text-[#111110] focus:outline-none focus:border-[#A68246]"
                    />
                  </div>
                </div>
              </div>

              {/* Trip Category */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                  {lang === 'ta' ? 'பயண வகை' : 'Charter Category'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-sans">
                  {[
                    { id: 'family', labelEn: 'Family Holiday', labelTa: 'குடும்ப சுற்றுலா' },
                    { id: 'temple', labelEn: 'Temple Yatra', labelTa: 'ஆன்மீக யாத்திரை' },
                    { id: 'wedding', labelEn: 'Wedding Guests', labelTa: 'திருமண நிகழ்வு' },
                    { id: 'corporate', labelEn: 'Corporate Outing', labelTa: 'அலுவலகப் பயணம்' },
                    { id: 'custom', labelEn: 'Custom Circuit', labelTa: 'பிற பயணம்' },
                  ].map((cat) => {
                    const isSelected = tripCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setTripCategory(cat.id as any)}
                        className={`h-10 px-2 rounded border text-xs font-medium transition ${
                          isSelected
                            ? 'bg-[#111110] text-[#F9F7F2] border-[#111110] font-semibold'
                            : 'border-[rgba(17,17,16,0.14)] text-[#111110]/80 hover:border-[#111110]'
                        }`}
                      >
                        {lang === 'ta' ? cat.labelTa : cat.labelEn}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pickup & Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'புறப்படும் ஊர்' : 'Pickup City'}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#111110]/40 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      placeholder={lang === 'ta' ? 'நாமக்கல் / திருச்செங்கோடு' : 'Namakkal / Tiruchengode'}
                      className="w-full h-12 pl-9 pr-3 rounded border border-[rgba(17,17,16,0.18)] text-base font-sans text-[#111110] focus:outline-none focus:border-[#A68246]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'செல்லும் ஊர்' : 'Destination'} *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#111110]/40 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder={lang === 'ta' ? 'எ.கா. மூணார் அல்லது திருப்பதி' : 'e.g. Munnar, Alleppey, or Tirupati'}
                      className="w-full h-12 pl-9 pr-3 rounded border border-[rgba(17,17,16,0.18)] text-base font-sans text-[#111110] focus:outline-none focus:border-[#A68246]"
                    />
                  </div>
                </div>
              </div>

              {/* 1-Tap Quick Destination Chips */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans text-[#111110]/65">
                  {lang === 'ta' ? 'அடிக்கடி செல்லும் இடங்கள் (தொட்டு தேர்வு செய்யவும்):' : 'Quick select popular destination:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_DESTINATIONS[lang].map((place) => (
                    <button
                      key={place}
                      type="button"
                      onClick={() => setDestination(place)}
                      className={`px-2.5 py-1.5 rounded text-xs font-sans border transition ${
                        destination === place
                          ? 'bg-[#A68246] text-[#111110] border-[#A68246] font-bold'
                          : 'bg-[#F9F7F2] text-[#111110]/80 border-[rgba(17,17,16,0.14)] hover:border-[#A68246]'
                      }`}
                    >
                      {place}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date, Duration & Passenger Count */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'தேதி' : 'Date'}
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full h-12 px-2.5 rounded border border-[rgba(17,17,16,0.18)] text-base font-mono text-[#111110] focus:outline-none focus:border-[#A68246]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'நாட்கள்' : 'Days'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    value={durationDays}
                    onChange={(e) => setDurationDays(e.target.value)}
                    className="w-full h-12 px-2.5 rounded border border-[rgba(17,17,16,0.18)] text-base font-mono text-[#111110] focus:outline-none focus:border-[#A68246]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                    {lang === 'ta' ? 'நபர்கள்' : 'Seats'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="23"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    className="w-full h-12 px-2.5 rounded border border-[rgba(17,17,16,0.18)] text-base font-mono text-[#111110] focus:outline-none focus:border-[#A68246]"
                  />
                </div>
              </div>

              {/* Special Notes / Requests */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-semibold text-[#111110]/80 uppercase">
                  {lang === 'ta' ? 'கூடுதல் குறிப்புகள் (விருப்பத்தேர்வு)' : 'Special Notes / Requests (Optional)'}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'ta' ? 'எ.கா. முதியவர்கள் உள்ளனர், ஏசி கூடுதல் தேவை' : 'e.g. Senior citizens traveling, specific pickup point'}
                  className="w-full h-11 px-3 rounded border border-[rgba(17,17,16,0.18)] text-sm font-sans text-[#111110] focus:outline-none focus:border-[#A68246]"
                />
              </div>

              {/* Submit CTA Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 rounded bg-[#A68246] hover:bg-[#8E6D35] text-[#111110] font-sans font-bold text-sm tracking-wide transition active:scale-98 flex items-center justify-center space-x-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'ta' ? 'வாட்ஸ்அப் மூலம் உறுதிப்படுத்த' : 'Send Charter Request via WhatsApp'}</span>
                </button>
                <div className="text-center pt-2 text-[10px] text-[#111110]/50 font-mono">
                  {lang === 'ta'
                    ? 'நேரடி உரிமையாளர் தொடர்பு • மறைமுக கட்டணங்கள் இல்லை'
                    : 'Direct Owner-Operator Communication • Zero Intermediary Markups'}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
