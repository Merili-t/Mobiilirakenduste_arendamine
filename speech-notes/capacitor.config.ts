import type { CapacitorConfig } from '@capacitor/cli';

// Capacitori seadistus: kuidas veebirakendus Androidi/iOS-i äpiks pakitakse
const config: CapacitorConfig = {
  appId: 'com.example.speechnotes', // äpi unikaalne ID (paketinimi)
  appName: 'Speech Notes',          // nimi, mida telefon näitab
  webDir: 'dist',                   // kaust, kust npx cap sync build'i võtab
};

export default config;
