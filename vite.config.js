import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repo at /bellalchin/. Set BASE=/ for a custom domain or user site.
export default defineConfig({
  base: process.env.BASE ?? '/bellalchin/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 700 }
});
