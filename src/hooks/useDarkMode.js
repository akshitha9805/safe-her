import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useDarkMode = () => {
  const [darkMode, setDarkMode] = useLocalStorage('safeher_dark_mode', () => {
    // Determine default mode by time if no user value exists
    const currentHour = new Date().getHours();
    // Default to dark mode after 7 PM (19:00) and before 6 AM
    return currentHour >= 19 || currentHour < 6;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return [darkMode, setDarkMode];
};
