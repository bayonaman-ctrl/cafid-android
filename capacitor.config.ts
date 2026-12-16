
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cafid.clubhousemanager',
  appName: 'CAFID Clubhouse Manager',
  webDir: 'www',

  server: {
    url: 'https://cafid-clubhouse-manager.lovable.app',
    cleartext: false,
    androidScheme: 'https'
  },

  android: {
    allowMixedContent: false
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 2500,
      launchAutoHide: true,
      launchFadeOutDuration: 300,
      backgroundColor: '#FFFFFF',
      androidScaleType: 'CENTER_INSIDE',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: false
    }
  }
};

export default config;
