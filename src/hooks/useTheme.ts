import { useCallback, useEffect, useState } from 'react';
import type { Theme } from '../data/site';

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  const current = document.documentElement.dataset.theme;
  if (current === 'dark' || current === 'light') return current;
  return 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B1120' : '#F4F2EE');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('skyguard-theme', next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 240);
  }, []);

  return { theme, toggleTheme };
}
