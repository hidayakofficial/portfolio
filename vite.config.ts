import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' makes every asset path relative, so the build works on
// GitHub Pages whether it's served from username.github.io or
// username.github.io/<repo-name>/ — no config change needed.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
