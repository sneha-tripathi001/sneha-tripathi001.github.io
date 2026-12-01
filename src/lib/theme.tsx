import { createContext, useContext, useEffect, type ReactNode } from 'react';

type ThemeValue = {
  mode: 'light';
  toggle: () => void;
};

const ThemeContext = createContext<ThemeValue>({ mode: 'light', toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = 'light';
    root.style.colorScheme = 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#ffffff');
    try {
      window.localStorage.setItem('st-theme', 'light');
    } catch {
      /* ignore */
    }
  }, []);

  return <ThemeContext.Provider value={{ mode: 'light', toggle: () => {} }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

