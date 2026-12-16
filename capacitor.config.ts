import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cafid.clubhousemanager',
  appName: 'CAFID Clubhouse Manager',
  webDir: 'www',
  server: {
    // The app loads the live Lovable deployment; keep the site published.
    url: 'https://cafid-clubhouse-manager.lovable.app',
    cleartext: false,
    androidScheme: 'https'
  }
};

export default config;
