import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'rewrite-css-public-assets-base',
      generateBundle(_options, bundle) {
        if (base === '/') return;
        const normalizedBase = base.endsWith('/') ? base : `${base}/`;
        for (const chunk of Object.values(bundle)) {
          if (chunk.type === 'asset' && chunk.fileName.endsWith('.css') && typeof chunk.source === 'string') {
            chunk.source = chunk.source.replace(
              /url\(\s*(['"]?)\/assets\//g,
              `url($1${normalizedBase}assets/`,
            );
          }
        }
      },
    },
  ],
  server: {
    host: true,
    port: 5174,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 5174,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
