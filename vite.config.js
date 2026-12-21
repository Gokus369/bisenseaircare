import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set for GitHub Pages, which serves the site from /bisenseaircare/.
// A normal domain needs no setting.
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react()] })
