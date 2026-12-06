// Vite'i seadistus: arendusserver (npm run dev) ja build (npm run build -> dist/)
import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  // Ionicu komponente ei eel-pakita, need laetakse ionic.esm.js kaudu
  optimizeDeps: {
    exclude: ['@ionic/core'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
      // Ionicu loader kopeeritakse dist-kausta eraldi failina (vt allpool)
      external: ['/ionic.esm.js'],
    },
  },
  plugins: [
    // Kopeerib failid build'i kausta muutmata kujul
    viteStaticCopy({
      targets: [
        {
          // Ionicu komponendifailid -> dist/
          src: 'node_modules/@ionic/core/dist/ionic/*',
          dest: '',
          // v3+ jätab kaustastruktuuri alles; stripBase kopeerib failid otse sihtkausta
          rename: { stripBase: true },
        },
        {
          // AR-lehed -> dist/ar/ (avatakse äpis iframe'is)
          src: 'src/ar/*.html',
          dest: 'ar',
          rename: { stripBase: true },
        },
      ],
    }),
  ],
});
