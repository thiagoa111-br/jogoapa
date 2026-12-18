import { defineConfig } from 'vite';

// GitHub Pages serves this repository under /jogoapa/; local dev and other hosts use /.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/jogoapa/' : '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          phaser: ['phaser'],
        },
      },
    },
  },
});
