import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the domain root (Vercel). Set BASE to serve from a subfolder.
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 700 }
});
