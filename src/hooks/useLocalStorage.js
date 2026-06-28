import { useState } from 'react';
import { storage } from '../services/storage';

export const useLocalStorage = (key, initialValue) => {
  // Read item from storage
  const [storedValue, setStoredValue] = useState(() => {
    return storage.get(key, initialValue);
  });

  // Setter wrapper
  const setValue = (value) => {
    try {
      // Allow value to be a function to match useState API
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      storage.set(key, valueToStore);
    } catch (error) {
      console.error(`useLocalStorage error setting key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};
