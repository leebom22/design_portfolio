import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every asset path relative, so the built site works at any address,
// including a GitHub Pages project site such as username.github.io/portfolio/.
export default defineConfig({ base: './', plugins: [react()] })
