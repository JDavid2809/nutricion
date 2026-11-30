import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'theme';
let currentMode: ThemeMode = 'system';
let mediaListenerRegistered = false;

function isDarkPreferred(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function setDocumentThemeClasses(isDark: boolean): void {
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.classList.toggle('ion-palette-dark', isDark);
}

async function syncSystemBars(isDark: boolean): Promise<void> {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await SystemBars.setStyle({
      style: isDark ? SystemBarsStyle.Dark : SystemBarsStyle.Light,
    });
  } catch {
    // SystemBars may not be available in all test/webview environments.
  }
}

/** Reads the persisted theme mode from Capacitor Preferences. */
export async function getStoredTheme(): Promise<ThemeMode> {
  try {
    const { value } = await Preferences.get({ key: THEME_STORAGE_KEY });
    if (value === 'light' || value === 'dark' || value === 'system') {
      return value;
    }
  } catch {
    // Fallback to system theme when storage is unavailable.
  }
  return 'system';
}

/** Applies the requested theme mode to Tailwind, Ionic, and native system bars. */
export async function applyTheme(mode: ThemeMode, persist = true): Promise<void> {
  currentMode = mode;
  const isDark = mode === 'dark' || (mode === 'system' && isDarkPreferred());

  setDocumentThemeClasses(isDark);
  await syncSystemBars(isDark);

  if (persist) {
    try {
      await Preferences.set({ key: THEME_STORAGE_KEY, value: mode });
    } catch {
      // Ignore persistence failures in restricted environments.
    }
  }
}

/** Initializes the theme from stored preferences and subscribes to OS theme changes. */
export async function initTheme(): Promise<void> {
  const storedMode = await getStoredTheme();
  await applyTheme(storedMode, false);

  if (mediaListenerRegistered || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return;
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery?.addEventListener?.('change', () => {
    if (currentMode === 'system') {
      void applyTheme('system', false);
    }
  });
  mediaListenerRegistered = true;
}
