import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// GitHub Pages serves this repository under /jogoapa/; local dev and other hosts use /.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/jogoapa/' : '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        iuna3d: resolve(process.cwd(), '3d.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/@babylonjs/core/Materials/PBR/')) return 'babylon-pbr';
          if (id.includes('/node_modules/@babylonjs/core/')) return 'babylon';
          if (id.includes('/node_modules/phaser/')) return 'phaser';
        },
      },
    },
  },
});
