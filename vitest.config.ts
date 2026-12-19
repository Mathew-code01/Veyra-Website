import path from 'path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/': path.resolve(__dirname, './src/'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    // Increase timeout for slower tests
    testTimeout: 60000,
    // Increase hook timeout for long async hooks
    hookTimeout: 30000,
    // Keep worker startup predictable on developer machines with 2–4 CPU threads.
    // Vitest 4 only supports maxWorkers; minWorkers is not a valid InlineConfig option.
    maxWorkers: 2,
  },

});