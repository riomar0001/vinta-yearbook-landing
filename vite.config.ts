import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Prevent Windows Explorer copy locks in public/images from crashing chokidar with EBUSY.
      ignored: ['**/public/images/**'],
    },
  },
});
