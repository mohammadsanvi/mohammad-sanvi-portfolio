import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE and VITE_HASH_ROUTER let the same codebase produce a portable
// static build (relative assets + hash routing) for previews or sub-path hosting.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});
