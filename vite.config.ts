import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  // Only load VITE_ prefixed vars to avoid leaking server secrets to the client bundle
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Only expose VITE_ prefixed variables to the client
      'process.env': Object.fromEntries(
        Object.entries(env).filter(([key]) => key.startsWith('VITE_'))
      ),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Allow ALL hosts - enables dynamic tunnel URLs without manual configuration
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      // Raise chunk size warning threshold to 800kb (our canvas engine is large by design)
      chunkSizeWarningLimit: 800,
      rollupOptions: {
        output: {
          manualChunks: {
            // Core React runtime — cached separately, changes rarely
            'vendor-react': ['react', 'react-dom'],
            // Animation library — large, cache separately
            'vendor-motion': ['motion/react', 'framer-motion'],
            // UI icons — cache separately
            'vendor-icons': ['lucide-react'],
          },
        },
      },
    },
  };
});
