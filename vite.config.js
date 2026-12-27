import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base, so the build works on GitHub Pages as well as on its own domain.
export default defineConfig({ base: './', plugins: [react()] })
