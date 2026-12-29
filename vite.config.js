import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The finished site is written to docs/, which GitHub Pages can serve directly.
export default defineConfig({ plugins: [react()], base: './', build: { outDir: 'docs' } })
