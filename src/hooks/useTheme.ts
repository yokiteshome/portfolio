import { useState, useEffect } from 'react';

export const useTheme = () => {
  // Default to light mode
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const preferredTheme = savedTheme || 'light';

    setTheme(preferredTheme);

    // Apply theme to document
    if (preferredTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Keep multiple hook instances in sync by listening for a global event
  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as 'light' | 'dark' | undefined;
      if (detail) {
        setTheme(detail);
        if (detail === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    };
    window.addEventListener('theme-change', onThemeChange as EventListener);
    return () => window.removeEventListener('theme-change', onThemeChange as EventListener);
  }, []);

  // Sync across tabs/windows via storage events
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === '__theme_update__') {
        const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
        if (saved) {
          setTheme(saved);
          if (saved === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);

    // Save to localStorage
    localStorage.setItem('theme', newTheme);

    // Apply to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Notify other instances (and other windows) about the change
    try {
      window.dispatchEvent(new CustomEvent('theme-change', { detail: newTheme }));
      // also emit storage event for other tabs
      localStorage.setItem('__theme_update__', String(Date.now()));
    } catch (e) {
      // ignore
    }
  };

  return { theme, toggleTheme };
};