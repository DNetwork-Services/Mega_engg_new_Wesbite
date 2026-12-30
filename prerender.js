// Saves every page as ready-made HTML so search engines receive the full content
import { preview } from 'vite'
import puppeteer from 'puppeteer'
import { writeFile, mkdir } from 'node:fs/promises'
import { pageSlugs } from './src/slugs.js'
const routes = ['about-us','business-lines','projects','our-blogs-2','careers','faqs','contact-mega-engineering-epc-company', ...pageSlugs, '']
const server = await preview({ preview: { port: 4180 } })
const browser = await puppeteer.launch({ args: process.env.CI ? ['--no-sandbox'] : [] })
const tab = await browser.newPage()
await tab.emulateMediaFeatures([{ name:'prefers-reduced-motion', value:'reduce' }])
const out = []
const base = process.env.BASE_PATH || '/'
for (const r of routes) {
  await tab.goto(`http://localhost:4180${base}${r ? r + '/' : ''}`, { waitUntil:'load' })
  await tab.waitForSelector('main > *')
  await new Promise(done => setTimeout(done, 500))
  out.push([r, await tab.content()]); console.log('pre-rendered', r || 'home')
}
await browser.close(); await new Promise(done => server.httpServer.close(done))
for (const [r, html] of out) { await mkdir(`dist/${r}`, { recursive:true }); await writeFile(`dist/${r ? r + '/' : ''}index.html`, html) }
