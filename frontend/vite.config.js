import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep the frontend on the port allowed by the Django development API.
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 3000,
    strictPort: true,
    open: '/register',
  },
})
