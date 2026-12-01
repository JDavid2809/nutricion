import type { CapacitorConfig } from '@capacitor/cli';
import { KeyboardResize, KeyboardStyle } from '@capacitor/keyboard';

const devUrl = process.env.CAP_SERVER_URL;

const config: CapacitorConfig = {
  appId: 'com.nutricion.app',
  appName: 'Nutricion',
  webDir: 'dist',
  backgroundColor: '#007200',
  ...(devUrl && {
    server: {
      url: devUrl,
      cleartext: devUrl.startsWith('http:'),
    },
  }),
  plugins: {
    Keyboard: {
      resize: KeyboardResize.Ionic,
      style: KeyboardStyle.Default,
      autoBackdropColor: 'auto',
    },
    SplashScreen: {
      launchAutoHide: false,
      showSpinner: false,
    },
    SystemBars: {
      insetsHandling: 'css',
      style: 'DARK',
      initialViewportFitValueHint: 'cover',
    },
  },
};

export default config;
