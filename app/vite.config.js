import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The built site is written to the repository root, which is what GitHub
// Pages serves. Source lives here in app/.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' },
});
