import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the domain root (Vercel, custom domains). The GitHub Pages workflow sets BASE=/bellalchin/.
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 700 }
});
