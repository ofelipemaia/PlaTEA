import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Em desenvolvimento o site abre em http://localhost:5173/.
// No build (GitHub Pages) ele fica em /PlaTEA/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/PlaTEA/' : '/',
}))