import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Static files (favicon) live in static/. The old frontend/public/ folder is no longer used.
  publicDir: 'static',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0, // keep fonts as files so the CSP can stay strict
  },
  server: {
    // During local development, send /api calls to the Node.js API.
    proxy: { '/api': 'http://localhost:8080' },
  },
});
