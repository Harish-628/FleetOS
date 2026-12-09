import React, { useState } from 'react';
import { SIGNATURE_CIRCUITS } from '../../../config/brandConfig';
import type { CircuitItem } from '../../../config/brandConfig';
import { MapPin, Calendar, Users, ArrowUpRight } from 'lucide-react';

interface SignatureCircuitsSectionProps {
  lang: 'en' | 'ta';
  onSelectCircuit: (circuit: CircuitItem) => void;
}

export const SignatureCircuitsSection: React.FC<SignatureCircuitsSectionProps> = ({
  lang,
  onSelectCircuit,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'kerala' | 'temple' | 'corporate'>('all');

  const filteredCircuits = selectedFilter === 'all'
    ? SIGNATURE_CIRCUITS
    : SIGNATURE_CIRCUITS.filter((c) => c.category === selectedFilter);

  return (
    <section id="signature-circuits" className="bg-[#111110] text-[#F9F7F2] py-16 sm:py-24 border-b border-[rgba(249,247,242,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[rgba(249,247,242,0.12)] pb-6 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono tracking-widest text-[#A68246] uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A68246]" />
              <span>{lang === 'ta' ? 'பிரபலமான தென்னிந்திய வழித்தடங்கள்' : 'Curated South India Expeditions'}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#F9F7F2]">
              {lang === 'ta' ? 'முக்கிய சுற்றுலா வழித்தடங்கள்' : 'Signature Tour Circuits'}
            </h2>
            <p className="text-sm text-[#F9F7F2]/70 font-sans">
              {lang === 'ta'
                ? 'மலைப்பாதைகள், ஆன்மீக ஸ்தலங்கள் மற்றும் திருமண விசேஷங்களுக்காக சிறப்பாக திட்டமிடப்பட்ட சுற்றுப்பயணங்கள்.'
                : 'Meticulously planned itineraries engineered for maximum scenery, zero fatigue, and stress-free group pacing.'}
            </p>
          </div>

          {/* Interactive Pill Filter Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded text-xs font-mono transition shrink-0 ${
                selectedFilter === 'all'
                  ? 'bg-[#A68246] text-[#111110] font-bold'
                  : 'border border-[rgba(249,247,242,0.18)] text-[#F9F7F2]/70 hover:text-white'
              }`}
            >
              {lang === 'ta' ? 'அனைத்தும்' : 'All Circuits'}
            </button>
            <button
              onClick={() => setSelectedFilter('kerala')}
              className={`px-3.5 py-1.5 rounded text-xs font-mono transition shrink-0 ${
                selectedFilter === 'kerala'
                  ? 'bg-[#A68246] text-[#111110] font-bold'
                  : 'border border-[rgba(249,247,242,0.18)] text-[#F9F7F2]/70 hover:text-white'
              }`}
            >
              {lang === 'ta' ? 'கேரளா & மலைப்பாதை' : 'Kerala & Ghats'}
            </button>
            <button
              onClick={() => setSelectedFilter('temple')}
              className={`px-3.5 py-1.5 rounded text-xs font-mono transition shrink-0 ${
                selectedFilter === 'temple'
                  ? 'bg-[#A68246] text-[#111110] font-bold'
                  : 'border border-[rgba(249,247,242,0.18)] text-[#F9F7F2]/70 hover:text-white'
              }`}
            >
              {lang === 'ta' ? 'ஆன்மீக யாத்திரை' : 'Temple Yatra'}
            </button>
            <button
              onClick={() => setSelectedFilter('corporate')}
              className={`px-3.5 py-1.5 rounded text-xs font-mono transition shrink-0 ${
                selectedFilter === 'corporate'
                  ? 'bg-[#A68246] text-[#111110] font-bold'
                  : 'border border-[rgba(249,247,242,0.18)] text-[#F9F7F2]/70 hover:text-white'
              }`}
            >
              {lang === 'ta' ? 'திருமணம் & கார்ப்பரேட்' : 'Wedding / Event'}
            </button>
          </div>
        </div>

        {/* Circuits Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredCircuits.map((circuit) => (
            <div
              key={circuit.id}
              className="rounded-lg bg-[#1A1917] border border-[rgba(249,247,242,0.12)] p-6 flex flex-col justify-between space-y-6 hover:border-[#A68246]/50 transition-all duration-200"
            >
              <div className="space-y-4">
                {/* Circuit Terrain Badge & Duration */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-[#111110] border border-[rgba(249,247,242,0.10)] text-[#A68246]">
                    {lang === 'ta' ? circuit.terrainBadgeTa : circuit.terrainBadgeEn}
                  </span>
                  <span className="flex items-center space-x-1 text-[#F9F7F2]/60">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{lang === 'ta' ? circuit.durationTa : circuit.duration}</span>
                  </span>
                </div>

                {/* Circuit Title */}
                <h3 className="font-serif text-2xl font-bold text-[#F9F7F2]">
                  {lang === 'ta' ? circuit.titleTa : circuit.titleEn}
                </h3>

                {/* Route Stops Sequence */}
                <div className="space-y-1.5 pt-2 border-t border-[rgba(249,247,242,0.08)]">
                  <div className="text-[11px] font-mono uppercase text-[#A68246] flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{lang === 'ta' ? 'பயண வழித்தடம்' : 'Key Destinations'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(lang === 'ta' ? circuit.routeStopsTa : circuit.routeStops).map((stop, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs px-2 py-0.5 rounded bg-[#111110] border border-[rgba(249,247,242,0.08)] text-[#F9F7F2]/90 font-sans"
                      >
                        {stop}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Ideal Group Size */}
                <div className="flex items-center space-x-2 text-xs text-[#F9F7F2]/70 font-sans pt-1">
                  <Users className="w-3.5 h-3.5 text-[#A68246] shrink-0" />
                  <span>{lang === 'ta' ? circuit.idealGroupTa : circuit.idealGroup}</span>
                </div>

                {/* Highlight Description */}
                <p className="text-xs text-[#F9F7F2]/75 font-sans leading-relaxed pt-1">
                  {lang === 'ta' ? circuit.highlightTa : circuit.highlightEn}
                </p>
              </div>

              {/* Action Button: Book This Route */}
              <div className="pt-4 border-t border-[rgba(249,247,242,0.08)]">
                <button
                  onClick={() => onSelectCircuit(circuit)}
                  className="w-full min-h-[48px] rounded bg-[#F9F7F2] hover:bg-[#A68246] text-[#111110] font-sans font-bold text-xs tracking-wide transition flex items-center justify-center space-x-2 active:scale-98"
                >
                  <span>{lang === 'ta' ? 'இந்த வழித்தடத்தை முன்பதிவு செய்ய' : 'Book This Route'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
