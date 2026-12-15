import React from 'react';
import { Bus, QrCode, Languages, Sun, Moon, LogOut, Shield, Crown, RefreshCw } from 'lucide-react';
import { triggerDriverHaptic } from '../lib/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../hooks/useTheme';
import { useSyncStatus } from '../services/useSyncStatus';
import { NotificationBellButton } from './AdvanceTourNotificationBanner';
import { api } from '../lib/api';

interface HeaderProps {
  currentView?: 'driver' | 'admin' | null;
  onSignOut?: () => void;
  onOpenQrModal: () => void;
  onOpenAlerts?: () => void;
}

export const CockpitHeader: React.FC<HeaderProps> = ({
  currentView,
  onSignOut,
  onOpenQrModal,
  onOpenAlerts,
}) => {
  const { t, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isOnline, isSyncing, queuedCount, flushSync } = useSyncStatus();
  const isSenthilraja = currentView === 'driver' && api.getDriverSession()?.username?.toLowerCase() === 'senthilraja';

  return (
    <header className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800 transition-colors duration-150 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          {/* Brand & Vehicle Badge */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-500/10 via-slate-100 to-amber-500/20 dark:from-amber-400/10 dark:via-zinc-800 dark:to-amber-500/10 border border-amber-300/40 dark:border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0 shadow-xs">
              <Bus className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-50 tracking-tight truncate font-sans">
                  {t.appName}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950/60 dark:to-yellow-950/40 border border-amber-400/60 dark:border-amber-500/50 text-amber-900 dark:text-amber-200 shadow-2xs shrink-0">
                  TN37AW6052
                </span>
                {/* Mobile live sync status dot */}
                <span
                  className={`w-2 h-2 rounded-full sm:hidden shrink-0 ${
                    isOnline && queuedCount === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                  }`}
                  title={isOnline ? 'Online' : 'Offline'}
                />
              </div>
              <div className="hidden sm:flex items-center space-x-1.5 text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                <span className="text-amber-700 dark:text-amber-400 font-medium flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block mr-1 animate-pulse"></span>
                  {t.busSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Integrated Sync Status Badge (Desktop / Tablet) */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 text-xs font-mono">
            <span className={`w-2 h-2 rounded-full shrink-0 ${
              isOnline && queuedCount === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
            }`} />
            <span className="font-semibold text-slate-700 dark:text-zinc-300">
              {isOnline && queuedCount === 0 ? t.onlineSynced : t.offlineQueued(queuedCount)}
            </span>
            <button
              onClick={() => {
                triggerDriverHaptic([30]);
                flushSync();
              }}
              disabled={isSyncing}
              className="ml-1 p-1 rounded hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-400 transition cursor-pointer"
              title="Force Sync / ஒத்திசைக்கவும்"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-teal-600 dark:text-teal-400' : ''}`} />
            </button>
          </div>

          {/* Action Controls: Theme, Language, Notifications, Active Role & Sign Out */}
          <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
            {/* Active Role Status Badge (Desktop) */}
            {currentView && (
              <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs font-mono">
                {currentView === 'admin' ? (
                  <>
                    <Shield className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-slate-800 dark:text-zinc-200 font-semibold">{t.adminPortal}</span>
                  </>
                ) : (
                  <>
                    <Crown className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-slate-800 dark:text-zinc-200 font-semibold">{t.driverPwa}</span>
                  </>
                )}
              </div>
            )}

            {/* Theme Toggle (Sun / Moon) - hidden for senthilraja */}
            {!isSenthilraja && (
              <button
                onClick={() => {
                  triggerDriverHaptic([25]);
                  toggleTheme();
                }}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700 flex items-center justify-center transition active:scale-95 cursor-pointer shadow-2xs"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
              </button>
            )}

            {/* Language Toggle Pill */}
            <button
              onClick={() => {
                triggerDriverHaptic([30]);
                toggleLanguage();
              }}
              className="h-9 sm:h-10 px-2 sm:px-3 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:border-amber-500/50 dark:hover:border-amber-400/50 text-xs font-semibold text-slate-700 dark:text-zinc-200 flex items-center space-x-1 transition active:scale-95 cursor-pointer shadow-2xs"
              title="Toggle Language / மொழி மாற்றுக"
            >
              <Languages className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 dark:text-amber-400" />
              <span className="font-mono text-[11px] sm:text-xs tracking-wider">
                <span className="sm:hidden">{t.currentLangName === 'English' ? 'தமிழ்' : 'EN'}</span>
                <span className="hidden sm:inline">{t.langToggle}</span>
              </span>
            </button>

            {/* 5-Day Advance Alerts Notification Bell */}
            <NotificationBellButton onClick={onOpenAlerts || onOpenQrModal} />

            {/* QR Code button (Hidden on phone view to maintain alignment, visible on tablet/desktop) */}
            <button
              onClick={() => {
                triggerDriverHaptic([40]);
                onOpenQrModal();
              }}
              className="hidden sm:flex w-10 h-10 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700 items-center justify-center transition active:scale-95 cursor-pointer shadow-2xs"
              title={t.scanQr}
            >
              <QrCode className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </button>

            {/* Sign Out Button (if logged in) */}
            {currentView && onSignOut && (
              <button
                onClick={() => {
                  triggerDriverHaptic([40]);
                  onSignOut();
                }}
                className="h-9 sm:h-10 px-2 sm:px-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center space-x-1.5 transition active:scale-95 cursor-pointer shadow-2xs"
                title="Sign Out / வெளியேறு"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline font-mono">{t.signOut}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Offline Notice Strip (only if items queued) */}
      {queuedCount > 0 && (
        <div className="md:hidden bg-amber-500/15 dark:bg-amber-400/10 border-t border-amber-300/40 dark:border-amber-700/50 px-3 py-1 flex items-center justify-between text-[11px] font-mono text-amber-900 dark:text-amber-200">
          <span className="truncate">⚠️ {t.offlineQueued(queuedCount)}</span>
          <button
            onClick={flushSync}
            disabled={isSyncing}
            className="ml-2 font-bold underline shrink-0 cursor-pointer"
          >
            {isSyncing ? t.syncing : t.forceSync}
          </button>
        </div>
      )}
    </header>
  );
};
