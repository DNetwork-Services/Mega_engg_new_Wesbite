// Copies each article with its own design and scripts. Run while the old pages are still live.
import { writeFile, mkdir, access } from 'node:fs/promises'
import { dirname } from 'node:path'
import { load } from 'cheerio'
import { saved } from './src/posts.js'
const SITE = 'https://www.mega.tc', done = new Set()
async function asset(ref, base) {
  if (!ref || /^(data:|#|mailto:|tel:)/.test(ref)) return ref
  const u = new URL(ref, base)
  if (u.origin !== SITE || !/\.(css|js|png|jpe?g|webp|gif|svg|mp4|webm|woff2?|pdf)$/i.test(u.pathname)) return ref
  const path = u.pathname.slice(1)
  if (!done.has(path)) {
    done.add(path)
    try {
      const r = await fetch(u); if (!r.ok) throw new Error(r.status)
      let body = Buffer.from(await r.arrayBuffer())
      if (path.endsWith('.css')) body = await css(body.toString(), u)
      await mkdir(dirname(`public/${path}`), { recursive:true }); await writeFile(`public/${path}`, body)
    } catch (e) { console.warn('FAILED', path, e.message) }
  }
  return u.pathname
}
async function css(text, base) {
  for (const [, ref] of [...text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)]) text = text.replaceAll(ref, await asset(ref, base))
  return text
}
await mkdir('public/articles', { recursive:true })
for (const { slug } of saved) {
  const out = `public/articles/${slug}.html`
  try { await access(out); continue } catch {}
  try {
    const url = `${SITE}/${slug}/`, r = await fetch(url); if (!r.ok) throw new Error(r.status)
    const $ = load(await r.text())
    // remove the old site menu and footer, keep the article's own parts
    $('header,nav,footer').filter((_, e) => $(e).find('a[href*="business-lines"],a[href*="privacy-policy"]').length > 0).remove()
    $('base').remove()
    for (const el of $('img,script[src],source,video,link[rel=stylesheet]').toArray())
      for (const a of ['src', 'href', 'poster']) if ($(el).attr(a)) $(el).attr(a, await asset($(el).attr(a), url))
    $('[srcset]').removeAttr('srcset')
    for (const el of $('style').toArray()) $(el).text(await css($(el).text(), url))
    $('head').append('<style>html,body{height:auto!important;min-height:0!important}</style>')
    await writeFile(out, $.html()); console.log('copied article', slug)
  } catch (e) { console.warn('FAILED article', slug, e.message) }
}
