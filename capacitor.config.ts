import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hablamos.app',
  appName: 'Hablamos',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    },
    VoiceRecorder: {
      // Native audio recorder plugin configuration
    }
  }
};

export default config;
