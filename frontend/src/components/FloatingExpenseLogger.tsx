import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Plus, X, RotateCcw, Pencil, Fuel, Receipt, ParkingCircle, Wallet } from 'lucide-react';
import { db, type ExpenseCategory, type LocalTripExpense } from '../db/fleet_db';
import { syncEngine } from '../services/syncEngine';
import { generateUUID } from '../lib/uuid';
import { triggerDriverHaptic } from '../lib/formatters';
import { parseExpenseVoiceCommand } from '../lib/speechParser';
import { api } from '../lib/api';

interface FloatingExpenseLoggerProps {
  tripId: string;
  lang: 'en' | 'ta';
  onExpenseChanged?: () => void;
}

const CATEGORY_META: Record<
  ExpenseCategory,
  { labelEn: string; labelTa: string; colorClass: string; Icon: React.FC<{ className?: string }> }
> = {
  diesel: {
    labelEn: 'Diesel',
    labelTa: 'டீசல்',
    colorClass: 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300',
    Icon: Fuel,
  },
  toll: {
    labelEn: 'Toll',
    labelTa: 'டோல்',
    colorClass: 'bg-sky-50 dark:bg-sky-950/50 border-sky-300 dark:border-sky-700 text-sky-800 dark:text-sky-300',
    Icon: Receipt,
  },
  parking: {
    labelEn: 'Parking',
    labelTa: 'பார்க்கிங்',
    colorClass: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300',
    Icon: ParkingCircle,
  },
  other: {
    labelEn: 'Other',
    labelTa: 'இதர செலவு',
    colorClass: 'bg-slate-100 dark:bg-zinc-800 border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-zinc-200',
    Icon: Wallet,
  },
};

export const FloatingExpenseLogger: React.FC<FloatingExpenseLoggerProps> = ({
  tripId,
  lang,
  onExpenseChanged,
}) => {
  const [speechLang, setSpeechLang] = useState<'en-IN' | 'ta-IN'>(lang === 'ta' ? 'ta-IN' : 'en-IN');
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  // Quick Add (+) / Edit Bottom Sheet
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingUuid, setEditingUuid] = useState<string | null>(null);
  const [category, setCategory] = useState<ExpenseCategory>('diesel');
  const [amountInput, setAmountInput] = useState('');
  const [litersInput, setLitersInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  // Auto-save Confirmation Toast with 5s Undo & Edit
  const [toastItem, setToastItem] = useState<LocalTripExpense | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setSpeechLang(lang === 'ta' ? 'ta-IN' : 'en-IN');
  }, [lang]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const showConfirmationToast = (saved: LocalTripExpense) => {
    setToastItem(saved);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastItem(null);
    }, 5000);
  };

  const saveExpense = async (
    cat: ExpenseCategory,
    amt: number,
    litersVal?: number,
    noteVal?: string,
    replaceUuid?: string | null
  ) => {
    if (amt <= 0) return;

    if (replaceUuid) {
      await db.trip_expenses.where('client_uuid').equals(replaceUuid).delete();
      await db.sync_queue.where('client_event_id').equals(replaceUuid).delete();
      if (navigator.onLine) {
        api.deleteTripExpense(tripId, replaceUuid).catch(() => {});
      }
    }

    const clientUuid = generateUUID();
    const nowIso = new Date().toISOString();
    const record: LocalTripExpense = {
      client_uuid: clientUuid,
      trip_id: tripId,
      category: cat,
      amount: amt,
      liters: cat === 'diesel' && litersVal && litersVal > 0 ? litersVal : undefined,
      note: noteVal?.trim() || undefined,
      logged_at: nowIso,
      created_at: nowIso,
      synced: false,
    };

    await db.trip_expenses.add(record);
    await syncEngine.queueEvent(
      'EXPENSE_LOG',
      clientUuid,
      {
        trip_id: tripId,
        category: cat,
        amount: amt,
        liters: record.liters,
        note: record.note,
      },
      nowIso
    );

    triggerDriverHaptic([40, 30]);
    showConfirmationToast(record);
    onExpenseChanged?.();
  };

  const handleUndoToast = async () => {
    if (!toastItem) return;
    triggerDriverHaptic([30]);
    await db.trip_expenses.where('client_uuid').equals(toastItem.client_uuid).delete();
    await db.sync_queue.where('client_event_id').equals(toastItem.client_uuid).delete();
    if (navigator.onLine) {
      api.deleteTripExpense(tripId, toastItem.client_uuid).catch(() => {});
    }
    setToastItem(null);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    onExpenseChanged?.();
  };

  const handleEditToast = () => {
    if (!toastItem) return;
    setEditingUuid(toastItem.client_uuid);
    setCategory(toastItem.category);
    setAmountInput(String(toastItem.amount));
    setLitersInput(toastItem.liters ? String(toastItem.liters) : '');
    setNoteInput(toastItem.note || '');
    setToastItem(null);
    setIsSheetOpen(true);
  };

  const handleStartVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(lang === 'ta' ? 'குரல் உள்ளீடு இந்த பிரவுசரில் இல்லை — + பொத்தானைப் பயன்படுத்தவும்.' : 'Voice recognition not supported — use + Quick Add.');
      setTimeout(() => setVoiceError(null), 3500);
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    triggerDriverHaptic([40]);
    setVoiceError(null);
    const recognition = new SpeechRecognition();
    recognition.lang = speechLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceError(lang === 'ta' ? 'குரல் கேட்கவில்லை — மீண்டும் முயற்சிக்கவும்.' : 'Could not hear clearly — try again or tap +.');
      setTimeout(() => setVoiceError(null), 3000);
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      const parsed = parseExpenseVoiceCommand(transcript);
      if (!parsed) {
        setVoiceError(
          lang === 'ta'
            ? `"${transcript}" — தொகை புரியவில்லை. உ.ம்: "டீசல் 4500"`
            : `Heard "${transcript}" — say category + amount (e.g. "Toll 650")`
        );
        setTimeout(() => setVoiceError(null), 4000);
        return;
      }
      await saveExpense(parsed.category, parsed.amount, undefined, parsed.note);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleQuickSheetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amountInput);
    if (isNaN(amt) || amt <= 0) return;
    const liters = litersInput ? parseFloat(litersInput) : undefined;
    await saveExpense(category, amt, liters, noteInput, editingUuid);
    setAmountInput('');
    setLitersInput('');
    setNoteInput('');
    setEditingUuid(null);
    setIsSheetOpen(false);
  };

  return (
    <>
      {/* 5-Second Auto-Save Confirmation Toast with [Undo] and [Edit] */}
      {toastItem && (
        <div className="fixed bottom-36 md:bottom-24 left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-50 p-3.5 rounded-xl bg-slate-900 dark:bg-zinc-800 text-white border border-emerald-500/40 shadow-xl flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-bold text-emerald-400">
              ✓ Added {CATEGORY_META[toastItem.category].labelEn} ₹{toastItem.amount.toLocaleString()}
            </div>
            <div className="text-[11px] font-mono text-slate-300 tabular-nums">
              {new Date(toastItem.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              {toastItem.note ? ` • ${toastItem.note}` : ''}
            </div>
          </div>

          <div className="flex items-center space-x-1.5 shrink-0">
            <button
              type="button"
              onClick={handleEditToast}
              className="px-2.5 py-1.5 rounded-md bg-slate-700 hover:bg-slate-600 text-xs font-semibold flex items-center space-x-1"
            >
              <Pencil className="w-3 h-3" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={handleUndoToast}
              className="px-2.5 py-1.5 rounded-md bg-rose-600 hover:bg-rose-500 text-xs font-semibold flex items-center space-x-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Undo</span>
            </button>
          </div>
        </div>
      )}

      {/* Voice Error Pill */}
      {voiceError && (
        <div className="fixed bottom-36 md:bottom-24 left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-50 p-3 rounded-lg bg-amber-950 text-amber-100 border border-amber-600 text-xs font-medium shadow-lg">
          {voiceError}
        </div>
      )}

      {/* Floating Thumb-Reachable Action Cluster (Above Mobile Bottom Nav) */}
      <div className="fixed bottom-20 md:bottom-6 right-4 z-40 flex items-center space-x-2">
        {/* Speech Language Quick Pill (EN / தமிழ்) */}
        <button
          type="button"
          onClick={() => setSpeechLang((prev) => (prev === 'en-IN' ? 'ta-IN' : 'en-IN'))}
          className="h-10 px-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-700 text-xs font-mono font-bold text-slate-800 dark:text-zinc-100 shadow-md"
          title="Voice input language"
        >
          {speechLang === 'ta-IN' ? 'தமிழ்' : 'EN'}
        </button>

        {/* 2-Tap Offline Quick Add (+) Fallback */}
        <button
          type="button"
          onClick={() => {
            triggerDriverHaptic([30]);
            setEditingUuid(null);
            setIsSheetOpen(true);
          }}
          className="w-12 h-12 rounded-full bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 text-white border border-slate-700 shadow-lg flex items-center justify-center transition active:scale-95"
          aria-label="Quick add expense"
          title={lang === 'ta' ? 'விரைவு செலவு பதிவு (+)' : 'Quick Add Expense (+)'}
        >
          <Plus className="w-6 h-6" />
        </button>

        {/* 56x56 Floating Microphone Button */}
        <button
          type="button"
          onClick={handleStartVoice}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition active:scale-95 border-2 ${
            isListening
              ? 'bg-rose-600 border-rose-300 text-white animate-pulse'
              : 'bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 border-teal-400/50 text-white'
          }`}
          aria-label="1-tap voice expense logger"
          title={lang === 'ta' ? 'பேச செலவைப் பதியவும்' : '1-Tap Voice Expense Logger'}
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>
      </div>

      {/* 2-Tap Quick Add (+) Bottom Sheet */}
      {isSheetOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 dark:bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-t-2xl sm:rounded-xl p-5 space-y-4 shadow-2xl pb-safe">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-zinc-50">
                  {editingUuid
                    ? lang === 'ta' ? 'செலவைத் திருத்தவும்' : 'Edit Expense'
                    : lang === 'ta' ? 'விரைவு செலவு பதிவு' : 'Quick Add Trip Expense'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {lang === 'ta' ? 'இணையம் இல்லாத போதும் உடனே சேமிக்கப்படும்' : 'Works 100% offline • Syncs automatically'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickSheetSubmit} className="space-y-4">
              {/* 4 Giant Category Buttons */}
              <div className="grid grid-cols-2 gap-2.5">
                {(['diesel', 'toll', 'parking', 'other'] as ExpenseCategory[]).map((cat) => {
                  const meta = CATEGORY_META[cat];
                  const Icon = meta.Icon;
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        triggerDriverHaptic([20]);
                        setCategory(cat);
                      }}
                      className={`min-h-[54px] px-3 rounded-lg border-2 flex items-center justify-center space-x-2 text-sm font-bold transition ${
                        active
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200'
                          : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-slate-700 dark:text-zinc-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{lang === 'ta' ? meta.labelTa : meta.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Large 16px Numeric Amount Input */}
              <div className="space-y-1">
                <label className="text-xs font-mono font-semibold uppercase text-slate-600 dark:text-zinc-400">
                  {lang === 'ta' ? 'தொகை (₹)' : 'Amount (₹ INR)'} *
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  required
                  autoFocus
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="e.g. 650"
                  className="w-full min-h-[52px] px-4 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono font-bold text-slate-900 dark:text-zinc-50 focus:outline-none focus:border-teal-600"
                />
              </div>

              {category === 'diesel' && (
                <div className="space-y-1">
                  <label className="text-xs font-mono font-semibold uppercase text-slate-600 dark:text-zinc-400">
                    {lang === 'ta' ? 'லிட்டர் (விருப்பத்தேர்வு)' : 'Liters (Optional)'}
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    value={litersInput}
                    onChange={(e) => setLitersInput(e.target.value)}
                    placeholder="e.g. 45"
                    className="w-full min-h-[48px] px-4 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base font-mono text-slate-900 dark:text-zinc-50 focus:outline-none focus:border-teal-600"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-mono font-semibold uppercase text-slate-600 dark:text-zinc-400">
                  {lang === 'ta' ? 'குறிப்பு (விருப்பத்தேர்வு)' : 'Note (Optional)'}
                </label>
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={lang === 'ta' ? 'எ.கா. வாலாஜா டோல்' : 'e.g. Walayar Toll / Lunch'}
                  className="w-full min-h-[48px] px-4 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base text-slate-900 dark:text-zinc-50 focus:outline-none focus:border-teal-600"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold text-sm tracking-wide transition active:scale-98"
              >
                {lang === 'ta' ? 'செலவை சேமிக்க' : 'Save Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
