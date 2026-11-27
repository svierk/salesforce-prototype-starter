import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the build portable (open from any static host or sub-path)
export default defineConfig({
  base: './',
  plugins: [react()]
});
