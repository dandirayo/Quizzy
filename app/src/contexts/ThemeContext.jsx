import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applySchemeToDOM(override, resolved) {
  if (typeof document === 'undefined') return;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) {
    metaScheme.setAttribute('content', override ?? 'light dark');
  }
  document.documentElement.dataset.theme = resolved;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', resolved === 'light' ? '#faf8f5' : '#0c111d');
  }
}

const ThemeContext = createContext({
  theme: 'dark',
  override: null,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [override, setOverride] = useState(() => getStoredOverride());
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme());

  const resolvedTheme = override ?? systemScheme;

  // Keep DOM synchronized whenever override or system preference changes
  useEffect(() => {
    applySchemeToDOM(override, resolvedTheme);
  }, [override, resolvedTheme]);

  // Listen to OS color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Sync theme override across browser tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setOverride(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Two-state toggle following modern-web-guidance dark-mode-toggle:
  // Target = opposite of currently rendered scheme.
  // If target matches current system preference, clear override so system preference resumes.
  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentRendered = override ?? currentSystem;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      setOverride(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore storage errors
      }
      setOverride(target);
    }
  }, [override]);

  return (
    <ThemeContext.Provider value={{ theme: resolvedTheme, override, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
