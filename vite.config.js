import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes every asset URL relative, so the site works on GitHub Pages
// whatever the repository is called (https://USER.github.io/REPO/) and also
// on a custom domain, without editing anything.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
  },
});
