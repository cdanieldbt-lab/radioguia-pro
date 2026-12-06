import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.radioguia.pro',
  appName: 'RadioGuía Pro',
  webDir: 'dist',
  ios: {
    contentInset: 'always',
    backgroundColor: '#060b14',
    allowsLinkPreview: false,
  },
};

export default config;
