import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import articles from './articles-plugin.js'
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react(), articles()] })
