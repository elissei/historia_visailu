import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages palvelee sivua osoitteessa /historia_visailu/
  base: '/historia_visailu/',
  plugins: [react()],
  server: {
    port: 4173
  }
});
