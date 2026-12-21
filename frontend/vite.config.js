import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward every request starting with /api to the Spring Boot server.
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
});
