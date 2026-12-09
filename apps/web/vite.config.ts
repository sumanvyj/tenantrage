/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sesh gives each session its own port; fall back to Vite's default.
const port = Number(process.env.SESH_SESSION_PORT ?? 5173);

export default defineConfig({
  // The site lives under /rage-against-the-landlord/ on GitHub Pages. Pages
  // are real paths (/issues/<id>/), so assets need absolute URLs.
  base: '/rage-against-the-landlord/',
  plugins: [react()],
  server: { port, strictPort: true },
  preview: { port, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
