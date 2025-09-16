import { useState, useEffect } from 'react';
import { ThemeState } from '@/types';

export const useTheme = () => {
  const [themeState, setThemeState] = useState<ThemeState>(() => {
    const savedTheme = localStorage.getItem('questverse-theme') as 'dark' | 'light';
    return {
      theme: savedTheme || 'dark',
      isDark: savedTheme !== 'light'
    };
  });

  useEffect(() => {
    // Apply theme to document
    if (themeState.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('questverse-theme', themeState.theme);
  }, [themeState.theme]);

  const toggleTheme = () => {
    setThemeState(prev => ({
      theme: prev.theme === 'dark' ? 'light' : 'dark',
      isDark: prev.theme !== 'dark'
    }));
  };

  return {
    ...themeState,
    toggleTheme
  };
};

