import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useApp, AppProvider } from './context/AppContext';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import Contacts from './pages/Contacts';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';

const AppContent = () => {
  const { activePage, sosState } = useApp();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'map':
        return <MapPage />;
      case 'contacts':
        return <Contacts />;
      case 'reports':
        return <Reports />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Wrapper to center the mobile layout in desktop view, or fill full on mobile screens */}
      <div className="max-w-md mx-auto min-h-screen flex flex-col justify-between relative bg-white dark:bg-slate-950 shadow-premium border-x border-slate-100 dark:border-slate-800">
        
        {/* Offline status indicator */}
        {isOffline && (
          <div className="bg-rose-500 text-white text-xs font-semibold py-2.5 px-4 flex items-center justify-center gap-2 sticky top-0 z-50 animate-bounce select-none">
            <WifiOff className="w-4 h-4" />
            <span>Offline mode active. Coordinates and cached zones remain active.</span>
          </div>
        )}

        {/* Content routing view container */}
        <main className={`flex-1 p-6 ${sosState === 'active' || sosState === 'countdown' ? 'p-0' : 'pb-24'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage + '-' + sosState}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Navigation bottom bar (only shown in safe mode) */}
        {sosState === 'idle' && <BottomNav />}
      </div>
    </div>
  );
};

export const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
