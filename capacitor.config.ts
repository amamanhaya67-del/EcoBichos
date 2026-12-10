import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ecobichos.game',
  appName: 'EcoBichos',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#123d62',
  android: { allowMixedContent: false }
};

export default config;
