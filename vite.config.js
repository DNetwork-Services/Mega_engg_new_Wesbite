import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import articles from './articles-plugin.js'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS
    ? '/Mega_engg_new_Wesbite/'
    : '/',
  plugins: [react(), articles()]
})
