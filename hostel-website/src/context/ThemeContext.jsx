import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = [
  { id: 'light',    label: 'Light',         icon: '☀️',  preview: ['#ffffff', '#2563eb', '#10b981'] },
  { id: 'dark',     label: 'Dark',          icon: '🌑',  preview: ['#0f172a', '#6366f1', '#22d3ee'] },
  { id: 'smoky',    label: 'Smoky Gray',    icon: '🌫️',  preview: ['#1c1c1e', '#9ca3af', '#f59e0b'] },
  { id: 'ocean',    label: 'Ocean Blue',    icon: '🌊',  preview: ['#0c1445', '#38bdf8', '#06b6d4'] },
  { id: 'sunset',   label: 'Sunset',        icon: '🌅',  preview: ['#1a0a00', '#f97316', '#ec4899'] },
  { id: 'forest',   label: 'Forest',        icon: '🌿',  preview: ['#0a1a0a', '#22c55e', '#84cc16'] },
  { id: 'midnight', label: 'Midnight',      icon: '🔮',  preview: ['#0d0d1a', '#a855f7', '#ec4899'] },
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('hostel-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hostel-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
