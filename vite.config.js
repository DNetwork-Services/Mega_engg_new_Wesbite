import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import articles from './articles-plugin.js'
export default defineConfig({ base: '/', plugins: [react(), articles()] })
