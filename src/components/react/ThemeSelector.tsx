import { useEffect, useState } from 'react';
import { ThemeSelector as DesignSystemThemeSelector, type ThemePreference } from 'suabochica-design-system';

const STORAGE_KEY = 'theme-preference';

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  } catch {
    // Use the system theme when storage is unavailable.
  }
  return 'system';
}

export default function ThemeSelector({ isEnglish }: { isEnglish: boolean }) {
  const [theme, setTheme] = useState<ThemePreference>('system');

  // Read saved preference and sync on mount and across tabs
  useEffect(() => {
    function syncPreference() {
      const preference = readPreference();
      setTheme(preference);
      document.documentElement.dataset.theme = preference;
    }
    function handleStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY || event.key === null) syncPreference();
    }
    syncPreference();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function changeTheme(value: ThemePreference) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // The theme still applies to the current page.
    }
  }

  return (
    <DesignSystemThemeSelector
      className="sua-site-header__theme theme-control"
      label={isEnglish ? 'Theme' : 'Tema'}
      value={theme}
      onChange={changeTheme}
      align="end"
      optionLabels={{
        system: isEnglish ? 'System' : 'Sistema',
        light: isEnglish ? 'Light' : 'Claro',
        dark: isEnglish ? 'Dark' : 'Oscuro',
      }}
    />
  );
}
