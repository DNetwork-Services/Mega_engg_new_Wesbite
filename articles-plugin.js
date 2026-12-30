// Serves each copied article as a real static page at /<slug>/ (no frame), with a new header and footer
import { readFileSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { saved } from './src/posts.js'
const bar = 'background:#06111f;color:#eef6fb;font-family:system-ui,sans-serif;padding:16px 6vw;display:flex;flex-wrap:wrap;gap:22px;align-items:center'
const link = (h, n) => `<a href="${h}" style="color:#eef6fb;text-decoration:none">${n}</a>`
const menu = [['/', 'Home'], ['/about-us/', 'About'], ['/business-lines/', 'Business lines'], ['/projects/', 'Projects'], ['/our-blogs-2/', 'Insights'], ['/contact-mega-engineering-epc-company/', 'Contact']].map(([h, n]) => link(h, n)).join('')
function page(slug) {
  const file = `public/articles/${slug}.html`
  if (!existsSync(file)) return null
  let html = readFileSync(file, 'utf8')
    .replace(/<body[^>]*>/i, m => `${m}<div style="${bar}"><a href="/"><img src="/assets/mega-logo-light.png" alt="MEGA Engineering" style="height:34px"></a>${menu}</div>`)
    .replace(/<\/body>/i, `<div style="${bar};justify-content:center">© 2026 MEGA EPC Projects Pvt. Ltd. ${link('https://wa.me/918380006704', 'WhatsApp us')} ${link('mailto:sales@mega.tc', 'sales@mega.tc')} ${link('/privacy-policy/', 'Privacy policy')}</div></body>`)
  if (!/rel=["']canonical/.test(html)) html = html.replace('</head>', `<link rel="canonical" href="https://www.mega.tc/${slug}/"></head>`)
  return html
}
export default () => ({
  name: 'articles',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const slug = req.url.split('?')[0].replace(/^\/|\/$/g, '')
      const html = saved.some(p => p.slug === slug) && page(slug)
      if (!html) return next()
      res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html)
    })
  },
  closeBundle() {
    for (const { slug } of saved) {
      const html = page(slug)
      if (!html) { console.warn('article not copied:', slug); continue }
      // point root paths at the site folder (needed on github.io)
      const base = process.env.BASE_PATH || '/'
      const fixed = html.replace(/(href|src|poster)=(["'])\/(?!\/)/g, `$1=$2${base}`).replace(/url\((["']?)\/(?!\/)/g, `url($1${base}`)
      mkdirSync(`dist/${slug}`, { recursive:true }); writeFileSync(`dist/${slug}/index.html`, fixed)
    }
    rmSync('dist/articles', { recursive:true, force:true })
  }
})
