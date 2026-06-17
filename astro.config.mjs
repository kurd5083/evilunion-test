import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import linaria from '@linaria/vite';

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [linaria()],
    server: {
      hmr: false,
    },
  },
});