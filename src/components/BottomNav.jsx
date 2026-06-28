import React from 'react';
import { Home, Map, Users, AlertTriangle, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BottomNav = () => {
  const { activePage, setActivePage } = useApp();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'reports', label: 'Reports', icon: AlertTriangle },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.03)] z-40">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className="relative flex flex-col items-center justify-center flex-1 h-full py-1 outline-none group"
              aria-label={`Navigate to ${item.label}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div
                className={`flex items-center justify-center w-12 h-8 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-indigo-400' 
                    : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-355'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110 stroke-[2.5px]' : 'scale-100 stroke-[2px] group-hover:scale-105'}`} />
              </div>
              <span
                className={`text-[9px] font-bold tracking-wider uppercase mt-1 transition-all duration-300 ${
                  isActive 
                    ? 'text-secondary dark:text-indigo-400' 
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.label}
              </span>
              
              {isActive && (
                <div className="absolute top-1 w-1.5 h-1.5 rounded-full bg-secondary dark:bg-indigo-400" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
