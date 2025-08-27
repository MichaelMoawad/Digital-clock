import { useState, useEffect } from 'react';
import { ThemeMode } from '../types/theme.types';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storageUtils';

const THEME_STORAGE_KEY = 'digital-clock-theme';

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    return getFromLocalStorage<ThemeMode>(THEME_STORAGE_KEY, 'light');
  });

  useEffect(() => {
    saveToLocalStorage(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
};
