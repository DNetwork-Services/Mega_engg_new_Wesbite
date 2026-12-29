import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname } from 'node:path'
import * as c from './src/content.js'
import { aboutImages } from './about-images.js'
import { saved } from './src/posts.js'
const all = [...c.projects.map(x => x[3][0].replace('-sm.jpg', '.jpg')), ...['distillation-plant-2','p-uganda-distillation','p-vmc-night','p-terna-1'].map(n => `assets/photos/${n}.jpg`), 'assets/hero-video-plant3.mp4', ...saved.map(p=>p.img), ...c.media, ...aboutImages, ...c.cbg, ...c.clients, ...c.lines.map(l=>l[1]), ...c.projects.flatMap(x=>x[3])]
for (const f of all) {
  const out = `public/${f}`
  try { await access(out); continue } catch {}
  try {
    const r = await fetch(`${c.SITE}/${f}`)
    if (!r.ok || r.headers.get('content-type')?.includes('text/html')) throw new Error(r.status)
    await mkdir(dirname(out), { recursive: true })
    await writeFile(out, Buffer.from(await r.arrayBuffer()))
    console.log('saved', f)
  } catch (e) { console.warn('FAILED', f, e.message) }
}
