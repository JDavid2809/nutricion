import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';

import { initTheme } from './theme';

/** Bootstraps platform CSS classes, theme synchronization, and native splash hiding. */
export async function initPlatform(): Promise<void> {
  const platform = Capacitor.getPlatform();
  document.documentElement.classList.add(`plt-${platform}`);

  await initTheme();

  if (Capacitor.isNativePlatform() && Capacitor.isPluginAvailable('SplashScreen')) {
    try {
      await SplashScreen.hide();
    } catch {
      // Avoid crashing startup if SplashScreen cannot hide yet.
    }
  }
}
