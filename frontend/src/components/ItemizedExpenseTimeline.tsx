import React from 'react';
import { Trash2, Fuel, Receipt, ParkingCircle, Wallet } from 'lucide-react';
import type { ExpenseCategory, LocalTripExpense } from '../db/fleet_db';

interface ItemizedExpenseTimelineProps {
  expenses: LocalTripExpense[];
  lang: 'en' | 'ta';
  extraDiesel?: number;
  onDelete?: (clientUuid: string) => void;
}

const BADGE_STYLES: Record<ExpenseCategory, { labelEn: string; labelTa: string; cls: string; Icon: React.FC<{ className?: string }> }> = {
  diesel: {
    labelEn: 'Diesel',
    labelTa: 'டீசல்',
    cls: 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    Icon: Fuel,
  },
  toll: {
    labelEn: 'Toll',
    labelTa: 'டோல்',
    cls: 'bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    Icon: Receipt,
  },
  parking: {
    labelEn: 'Parking',
    labelTa: 'பார்க்கிங்',
    cls: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    Icon: ParkingCircle,
  },
  other: {
    labelEn: 'Other',
    labelTa: 'இதர',
    cls: 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-zinc-700',
    Icon: Wallet,
  },
};

export const ItemizedExpenseTimeline: React.FC<ItemizedExpenseTimelineProps> = ({
  expenses,
  lang,
  extraDiesel = 0,
  onDelete,
}) => {
  const totals = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    },
    { diesel: extraDiesel, toll: 0, parking: 0, other: 0 } as Record<ExpenseCategory, number>
  );

  return (
    <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-4 space-y-3 shadow-xs">
      {/* Live Expense Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-zinc-800">
        <span className="text-xs font-mono font-bold uppercase text-slate-700 dark:text-zinc-300">
          {lang === 'ta' ? 'பயண செலவுகள் பட்டியல்' : 'Live Expense Strip'}
        </span>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums">
          <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            {lang === 'ta' ? 'டீசல்' : 'Diesel'}: ₹{totals.diesel.toLocaleString()}
          </span>
          <span className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
            {lang === 'ta' ? 'டோல்' : 'Toll'}: ₹{totals.toll.toLocaleString()}
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {lang === 'ta' ? 'பார்க்கிங்' : 'Parking'}: ₹{totals.parking.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Scrollable Timestamped Timeline */}
      {expenses.length === 0 ? (
        <div className="py-4 text-center text-xs text-slate-500 dark:text-zinc-400 font-mono">
          {lang === 'ta'
            ? 'செலவுகள் எதுவும் இல்லை. கீழே உள்ள மைக் (🎤) அல்லது + பொத்தானை அழுத்தவும்.'
            : 'No bills logged yet. Tap the floating Mic (🎤) or + button to log expenses.'}
        </div>
      ) : (
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {expenses.map((exp) => {
            const meta = BADGE_STYLES[exp.category] || BADGE_STYLES.other;
            const Icon = meta.Icon;
            return (
              <div
                key={exp.client_uuid}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <span className={`px-2 py-1 rounded border text-[10px] font-mono font-bold flex items-center space-x-1 shrink-0 ${meta.cls}`}>
                    <Icon className="w-3 h-3" />
                    <span>{lang === 'ta' ? meta.labelTa : meta.labelEn}</span>
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono font-bold text-slate-900 dark:text-zinc-100 tabular-nums">
                      ₹{exp.amount.toLocaleString()}
                      {exp.liters ? <span className="text-slate-500 font-normal ml-1">({exp.liters} L)</span> : null}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 truncate">
                      {new Date(exp.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {exp.note ? ` • ${exp.note}` : ''}
                    </div>
                  </div>
                </div>

                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(exp.client_uuid)}
                    className="p-1.5 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition shrink-0"
                    title="Delete expense"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
