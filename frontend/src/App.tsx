import { useState, useEffect } from 'react';
import { CockpitHeader } from './components/CockpitHeader';
import { DriverDashboard } from './features/driver/DriverDashboard';
import { AdminPortal } from './features/admin/AdminPortal';
import { UnifiedLogin } from './features/auth/UnifiedLogin';
import { DriverQrModal } from './components/DriverQrModal';
import { PublicShowcase } from './features/showcase/PublicShowcase';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { ThemeProvider } from './hooks/useTheme';
import { api, type DriverSession } from './lib/api';

type RouteView = 'public' | 'driver' | 'admin' | 'login';

function parseCurrentRoute(): RouteView {
  if (typeof window === 'undefined') return 'public';
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase().replace('#', '');

  if (pathname === '/admin' || hash === 'admin') return 'admin';
  if (pathname === '/driver' || hash === 'driver') return 'driver';
  if (pathname === '/login' || hash === 'login' || hash === 'crew') return 'login';
  return 'public';
}

export function AppContent() {
  const [sessionRole, setSessionRole] = useState<'driver' | 'admin' | null>(() => {
    if (api.getAdminToken()) return 'admin';
    if (api.getDriverSession()) return 'driver';
    return null;
  });

  const [currentRoute, setCurrentRoute] = useState<RouteView>(parseCurrentRoute);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const { setLanguage } = useLanguage();

  // Synchronize hash changes and location routing
  useEffect(() => {
    const handleRouteSync = () => {
      const detected = parseCurrentRoute();
      setCurrentRoute(detected);

      // Also sync session role
      if (api.getAdminToken()) {
        setSessionRole('admin');
      } else if (api.getDriverSession()) {
        setSessionRole('driver');
      }
    };

    handleRouteSync();
    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  const handleLoginSuccess = (role: 'driver' | 'admin', session?: DriverSession) => {
    const activeDriver = session?.username || api.getDriverSession()?.username;
    if (role === 'driver' && activeDriver?.toLowerCase() === 'senthilraja') {
      setLanguage('ta');
    } else {
      setLanguage('en');
    }
    setSessionRole(role);
    setCurrentRoute(role);
    window.location.hash = role;
  };

  const handleSignOut = () => {
    api.clearAdminToken();
    api.clearDriverSession();
    setSessionRole(null);
    setCurrentRoute('public');
    window.location.hash = '';
  };

  const handleOpenCrewPortal = () => {
    if (api.getAdminToken()) {
      setSessionRole('admin');
      setCurrentRoute('admin');
      window.location.hash = 'admin';
    } else if (api.getDriverSession()) {
      setSessionRole('driver');
      setCurrentRoute('driver');
      window.location.hash = 'driver';
    } else {
      setCurrentRoute('login');
      window.location.hash = 'login';
    }
  };

  const handleNavigateToConsole = (role: 'driver' | 'admin') => {
    setCurrentRoute(role);
    window.location.hash = role;
  };

  const handleReturnToPublic = () => {
    setCurrentRoute('public');
    window.location.hash = '';
  };

  // 1. PUBLIC SHOWCASE ROUTE (Default at /)
  if (currentRoute === 'public') {
    return (
      <PublicShowcase
        onOpenCrewLogin={handleOpenCrewPortal}
        loggedInRole={sessionRole}
        onNavigateToConsole={handleNavigateToConsole}
      />
    );
  }

  // 2. INTERNAL FLEETOS ROUTES (/admin, /driver, #admin, #driver, #login)
  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 flex flex-col pb-safe transition-colors duration-150">
      {/* Cockpit Header with Duty Status, Sync State & Role Actions */}
      <CockpitHeader
        currentView={sessionRole}
        onSignOut={sessionRole ? handleSignOut : undefined}
        onOpenQrModal={() => setIsQrModalOpen(true)}
      />

      {/* Sub-bar with shortcut back to Public Showcase */}
      <div className="bg-slate-100 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 px-4 py-1.5 text-xs font-mono flex items-center justify-between">
        <span className="text-slate-500 dark:text-zinc-400">
          FleetOS Internal Console • <strong className="text-amber-600 dark:text-amber-400">TN37AW6052</strong>
        </span>
        <button
          onClick={handleReturnToPublic}
          className="text-teal-700 dark:text-teal-400 hover:underline font-semibold flex items-center space-x-1"
        >
          <span>← View Public Launch Website</span>
        </button>
      </div>

      {/* Main Internal Views */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        {currentRoute === 'login' || sessionRole === null ? (
          <UnifiedLogin onLoginSuccess={handleLoginSuccess} />
        ) : currentRoute === 'driver' && sessionRole === 'driver' ? (
          <DriverDashboard onLogout={handleSignOut} />
        ) : currentRoute === 'admin' && sessionRole === 'admin' ? (
          <AdminPortal onLogout={handleSignOut} />
        ) : (
          <UnifiedLogin onLoginSuccess={handleLoginSuccess} />
        )}
      </main>

      {/* Dashboard QR Launch Modal */}
      <DriverQrModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
