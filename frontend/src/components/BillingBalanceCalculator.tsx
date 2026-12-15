import React from 'react';
import type { BillingMode } from '../db/fleet_db';

export interface BillingCalculatorValues {
  billingMode: BillingMode;
  ratePerKm: number;
  dayRentRate: number;
  numDays: number;
  customTotalRent: number;
  startKm: number;
  endKm: number;
  manualTotalKm?: number;
  advanceAmount: number;
  includeTollParkingInBill: boolean;
  driverBata: number;
}

interface BillingBalanceCalculatorProps {
  values: BillingCalculatorValues;
  totalDiesel: number;
  totalToll: number;
  totalParking: number;
  totalOther: number;
  lang: 'en' | 'ta';
  showNetProfit?: boolean;
  onChange: (updated: BillingCalculatorValues) => void;
  onSave?: () => void;
  isSaving?: boolean;
}

export const BillingBalanceCalculator: React.FC<BillingBalanceCalculatorProps> = ({
  values,
  totalDiesel,
  totalToll,
  totalParking,
  totalOther,
  lang,
  showNetProfit = false,
  onChange,
  onSave,
  isSaving = false,
}) => {
  const computedKm =
    values.manualTotalKm !== undefined && values.manualTotalKm >= 0
      ? values.manualTotalKm
      : values.endKm > values.startKm
      ? values.endKm - values.startKm
      : 0;

  let baseRent = 0;
  if (values.billingMode === 'per_km') {
    baseRent = Math.round(computedKm * (values.ratePerKm || 0));
  } else if (values.billingMode === 'day_rent') {
    baseRent = Math.round((values.numDays || 0) * (values.dayRentRate || 0));
  } else {
    baseRent = Math.round(values.customTotalRent || 0);
  }

  const customerTollParking = values.includeTollParkingInBill ? totalToll + totalParking : 0;
  const totalCustomerBill = baseRent + customerTollParking;
  const balanceDue = totalCustomerBill - (values.advanceAmount || 0);
  const netProfit =
    totalCustomerBill - (totalDiesel + totalToll + totalParking + totalOther + (values.driverBata || 0));

  const setField = <K extends keyof BillingCalculatorValues>(key: K, val: BillingCalculatorValues[K]) => {
    onChange({ ...values, [key]: val });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50">
            {lang === 'ta' ? 'வாடகை & பாக்கி கணக்கீடு' : 'Trip Billing & Balance Calculator'}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">
            {lang === 'ta' ? 'கிலோமீட்டர் / நாள் வாடகை / பேக்கேஜ் தேர்வு' : 'Per KM • Day Rent • Custom Package'}
          </p>
        </div>
        {onSave && (
          <button
            type="button"
            disabled={isSaving}
            onClick={onSave}
            className="px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 text-white text-xs font-bold transition"
          >
            {isSaving ? (lang === 'ta' ? 'சேமிக்கிறது...' : 'Saving...') : lang === 'ta' ? 'கட்டணம் சேமி' : 'Save Billing'}
          </button>
        )}
      </div>

      {/* Segmented Billing Mode Toggle */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800">
        {(
          [
            { id: 'per_km', labelEn: 'Per KM', labelTa: 'கி.மீ கணக்கு' },
            { id: 'day_rent', labelEn: 'Day Rent', labelTa: 'நாள் வாடகை' },
            { id: 'custom_package', labelEn: 'Custom Package', labelTa: 'மொத்த பேக்கேஜ்' },
          ] as const
        ).map((m) => {
          const active = values.billingMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setField('billingMode', m.id)}
              className={`min-h-[42px] rounded-md text-xs font-bold transition ${
                active
                  ? 'bg-white dark:bg-zinc-800 text-teal-700 dark:text-teal-400 shadow-xs border border-slate-200 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
              }`}
            >
              {lang === 'ta' ? m.labelTa : m.labelEn}
            </button>
          );
        })}
      </div>

      {/* Mode-Specific Editable Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {values.billingMode === 'per_km' && (
          <>
            <div>
              <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                {lang === 'ta' ? 'கி.மீ கட்டணம் (₹)' : 'Rate per KM (₹)'}
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={values.ratePerKm}
                onChange={(e) => setField('ratePerKm', parseFloat(e.target.value) || 0)}
                className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                {lang === 'ta' ? 'மொத்த கி.மீ (அல்லது மீட்டர்)' : 'Total KM (Auto or Manual)'}
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={values.manualTotalKm !== undefined ? values.manualTotalKm : computedKm}
                onChange={(e) =>
                  setField('manualTotalKm', e.target.value === '' ? undefined : parseFloat(e.target.value) || 0)
                }
                className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
              />
            </div>
          </>
        )}

        {values.billingMode === 'day_rent' && (
          <>
            <div>
              <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                {lang === 'ta' ? 'ஒரு நாள் வாடகை (₹)' : 'Day Rent Rate (₹)'}
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={values.dayRentRate}
                onChange={(e) => setField('dayRentRate', parseFloat(e.target.value) || 0)}
                className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                {lang === 'ta' ? 'நாட்கள் எண்ணிக்கை' : 'Number of Days'}
              </label>
              <input
                type="number"
                inputMode="decimal"
                step="0.5"
                value={values.numDays}
                onChange={(e) => setField('numDays', parseFloat(e.target.value) || 0)}
                className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
              />
            </div>
          </>
        )}

        {values.billingMode === 'custom_package' && (
          <div className="sm:col-span-2">
            <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
              {lang === 'ta' ? 'ஒப்பந்த மொத்த வாடகை (₹)' : 'Custom Package Total Rent (₹)'}
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={values.customTotalRent}
              onChange={(e) => setField('customTotalRent', parseFloat(e.target.value) || 0)}
              className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
            />
          </div>
        )}

        {/* Start KM & End KM */}
        <div>
          <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
            {lang === 'ta' ? 'தொடக்க கி.மீ' : 'Start KM'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={values.startKm}
            onChange={(e) => setField('startKm', parseFloat(e.target.value) || 0)}
            className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono text-slate-900 dark:text-zinc-50"
          />
        </div>
        <div>
          <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
            {lang === 'ta' ? 'முடிவு கி.மீ' : 'End KM'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={values.endKm || ''}
            placeholder="0"
            onChange={(e) => setField('endKm', parseFloat(e.target.value) || 0)}
            className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono text-slate-900 dark:text-zinc-50"
          />
        </div>

        {/* Advance Paid */}
        <div>
          <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-zinc-400">
            {lang === 'ta' ? 'முன்பணம் பெற்றது (Advance ₹)' : 'Advance Paid (₹)'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={values.advanceAmount}
            onChange={(e) => setField('advanceAmount', parseFloat(e.target.value) || 0)}
            className="w-full min-h-[46px] mt-1 px-3 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50"
          />
        </div>

        {/* Toggle: Add Toll & Parking to Customer Bill */}
        <div className="flex items-end">
          <label className="w-full min-h-[46px] px-3 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 flex items-center justify-between cursor-pointer select-none">
            <span className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
              {lang === 'ta' ? 'டோல் & பார்க்கிங் பில்லில் சேர்க்க' : 'Add Toll & Parking to Customer Bill'}
            </span>
            <input
              type="checkbox"
              checked={values.includeTollParkingInBill}
              onChange={(e) => setField('includeTollParkingInBill', e.target.checked)}
              className="w-5 h-5 accent-teal-600"
            />
          </label>
        </div>
      </div>

      {/* Live Highlighted Summary Card */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2 font-mono text-xs tabular-nums">
        <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
          <span>{lang === 'ta' ? 'அடிப்படை வாடகை' : 'Base Rent'}</span>
          <span className="font-semibold text-slate-900 dark:text-zinc-100">₹{baseRent.toLocaleString()}</span>
        </div>

        {values.includeTollParkingInBill && (
          <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
            <span>{lang === 'ta' ? 'வாடிக்கையாளர் டோல் & பார்க்கிங்' : 'Customer Toll & Parking'}</span>
            <span className="font-semibold text-slate-900 dark:text-zinc-100">+ ₹{customerTollParking.toLocaleString()}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-800 dark:text-zinc-200 pt-1 border-t border-slate-200 dark:border-zinc-800">
          <span className="font-bold">{lang === 'ta' ? 'மொத்த பில்' : 'Total Rent'}</span>
          <span className="font-bold">₹{totalCustomerBill.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between text-amber-700 dark:text-amber-400">
          <span>{lang === 'ta' ? 'கழிவு முன்பணம் (Advance)' : 'Less Advance Paid'}</span>
          <span className="font-semibold">- ₹{(values.advanceAmount || 0).toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-slate-300 dark:border-zinc-700">
          <span className="text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
            {lang === 'ta' ? 'வசூலிக்க வேண்டிய பாக்கி' : 'FINAL BALANCE TO COLLECT'}
          </span>
          <span className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400">
            ₹{balanceDue.toLocaleString()}
          </span>
        </div>

        {showNetProfit && (
          <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-300 dark:border-zinc-700 text-xs">
            <span className="text-slate-600 dark:text-zinc-400 font-bold">
              {lang === 'ta' ? 'நிகர லாபம் (Net Profit)' : 'Net Profit (After Diesel, Tolls & Bata)'}
            </span>
            <span className={`font-extrabold ${netProfit >= 0 ? 'text-teal-700 dark:text-teal-400' : 'text-rose-600'}`}>
              ₹{netProfit.toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
