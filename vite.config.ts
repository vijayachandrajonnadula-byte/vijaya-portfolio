import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          'mui-core': ['@mui/material', '@emotion/react', '@emotion/styled'],
          'mui-icons': ['@mui/icons-material'],
          'react-core': ['react', 'react-dom', 'react-router-dom'],
          // framer-motion drives animation on the portfolio itself, so it gets
          // its own chunk. Left inside fieldflow-vendor it would drag recharts
          // and dayjs onto the home page for no reason.
          'motion': ['framer-motion'],
          'fieldflow-vendor': ['zustand', 'dayjs', 'recharts'],
        },
      },
    },
  },
  plugins: [
    {
      // In dev, Vite answers any folder URL with the portfolio's index.html. Serve the Storybook and the gallery's own index instead.
      name: 'static-app-index',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url && /^\/(pulse-storybook|pulse-gallery)\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^(\/[^/?]+)\/?/, '$1/index.html');
          next();
        });
      },
    },
    react(),
    // The portfolio does not work offline. Earlier builds installed a service worker (left over from the hidden
    // FieldFlow app) that precached about 8 MB. `selfDestroying` ships a worker that removes itself and its caches
    // from returning visitors' browsers. Keep it: deleting the plugin would leave the old worker in place.
    VitePWA({
      selfDestroying: true,
      manifest: false,
      injectRegister: false, // new visitors get no worker; browsers that already have one fetch this update themselves
    }),
  ],
});
