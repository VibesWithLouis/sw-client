import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import { resolve } from 'node:path';

const apiTarget = process.env.VITE_API_URL || 'http://localhost:8000';

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
  ],
  root: resolve(__dirname, 'src/renderer'),
  publicDir: 'public',
  base: '/',
  build: {
    outDir: resolve(__dirname, 'build/web'),
    emptyOutDir: true,
  },
  server: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
    proxy: {
      '/api': { target: apiTarget, changeOrigin: true },
      '/space': { target: apiTarget, changeOrigin: true },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src/renderer'),
      '@components': resolve(__dirname, './src/renderer/components'),
      '@stores': resolve(__dirname, './src/renderer/stores'),
      '@assets': resolve(__dirname, './src/renderer/public'),
    },
    extensions: ['.js', '.json', '.jsx', '.mjs', '.ts', '.tsx', '.vue'],
  },
});
