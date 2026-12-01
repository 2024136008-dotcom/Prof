import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The Pages workflow supplies /<repository>/, or / for a user site.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
