import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/dev/', // replace 'dev' with your repo name if different
  plugins: [react()],
})
