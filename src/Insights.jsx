import { useEffect, useState } from 'react'
import DOMPurify from 'dompurify'
import { saved } from './posts.js'
const API = import.meta.env.VITE_WP_API
const day = d => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })
const text = html => new DOMParser().parseFromString(html, 'text/html').body.textContent

export default function Insights({ slug }) {
  const [posts, setPosts] = useState(null)
  useEffect(() => {
    setPosts(null)
    if (!API) return setPosts(saved)
    let live = true
    fetch(`${API}/posts?_embed&per_page=24${slug ? `&slug=${encodeURIComponent(slug)}` : ''}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(list => live && setPosts([...list.map(p => ({ date:p.date, slug:p.slug, title:text(p.title.rendered), body:p.content.rendered, img:p._embedded?.['wp:featuredmedia']?.[0]?.source_url })), ...(slug ? [] : saved)]))
      .catch(() => live && setPosts(saved))
    return () => { live = false }
  }, [slug])
  if (!posts) return <section className="center"><p>Loading articles</p></section>
  const one = slug && posts.find(p => p.slug === slug && p.body)
  if (one) return <section className="post"><a href="/our-blogs-2/">All articles</a><h1>{one.title}</h1><p>{day(one.date)}</p>
    {one.img && <img src={one.img} alt=""/>}<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(one.body) }}/></section>
  return <><section className="title"><h1>Insights</h1><p>Technical articles, industry developments and company news.</p></section>
    <section><div className="grid">{[...posts].sort((a,b) => b.date.localeCompare(a.date)).map(p =>
      <a className="card" key={p.slug} href={p.body ? `/our-blogs-2/${p.slug}/` : `/${p.slug}/`}>{p.img && <img src={p.img} alt="" loading="lazy"/>}<h3>{p.title}</h3><p>{day(p.date)}</p></a>)}</div></section></>
}
