import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

/** Initializes status bar styling so white icons match the #007200 top header band. */
export async function initTheme(): Promise<void> {
  document.documentElement.classList.remove('dark', 'ion-palette-dark');

  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await SystemBars.setStyle({ style: SystemBarsStyle.Dark });
  } catch {
    // Ignore when SystemBars is unavailable in browser/test environments.
  }

  if (Capacitor.isPluginAvailable('StatusBar')) {
    try {
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#007200' });
    } catch {
      // Ignore on iOS or edge-to-edge targets where background color is ignored.
    }
  }
}
