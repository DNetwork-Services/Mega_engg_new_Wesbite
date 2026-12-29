// Copies text and images of the current pages into src/pages.json. Run BEFORE replacing the live site.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { load } from 'cheerio'
import { pageSlugs } from './src/slugs.js'
const SITE = 'https://www.mega.tc', FILE = 'src/pages.json'
const pages = JSON.parse(await readFile(FILE, 'utf8'))
for (const slug of pageSlugs) {
  if (pages[slug]) continue
  try {
    const r = await fetch(`${SITE}/${slug}/`)
    if (!r.ok) throw new Error(r.status)
    const $ = load(await r.text())
    $('script,style,header,nav,footer,form,noscript,svg').remove()
    const root = $('main').length ? $('main') : $('body'), blocks = [], seen = new Set()
    for (const el of root.find('h1,h2,h3,h4,p,li,img,figcaption,td,th,dt,dd,strong,a[href$=".pdf"]').toArray()) {
      const tag = el.tagName
      if (tag === 'img') {
        const src = $(el).attr('src'); if (!src) continue
        const url = new URL(src, `${SITE}/${slug}/`)
        if (url.origin !== SITE || url.pathname.includes('logo') || seen.has(url.pathname)) continue
        seen.add(url.pathname)
        const file = url.pathname.slice(1), img = await fetch(url)
        if (!img.ok) { console.warn('FAILED', file); continue }
        await mkdir(dirname(`public/${file}`), { recursive:true })
        await writeFile(`public/${file}`, Buffer.from(await img.arrayBuffer()))
        blocks.push({ tag, src:file, text:$(el).attr('alt') || '' }); continue
      }
      // skip text already covered by a parent block
      if ($(el).parents('p,li,td,th,dd,dt,h1,h2,h3,h4,figcaption,a[href$=".pdf"]').length) continue
      const text = $(el).text().replace(/\s+/g, ' ').trim()
      if (text) blocks.push({ tag, text, ...(tag === 'a' && { href:$(el).attr('href') }) })
    }
    if (!blocks.length) throw new Error('no content found')
    pages[slug] = blocks; console.log('copied', slug, blocks.length)
  } catch (e) { console.warn('FAILED page', slug, e.message) }
}
await writeFile(FILE, JSON.stringify(pages, null, 1))
