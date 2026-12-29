import pages from './pages.json'
function Block({ b }) {
  if (b.tag === 'img') return <img src={b.src} alt={b.text} loading="lazy"/>
  if (b.tag === 'a') return <a className="btn" href={b.href}>{b.text}</a>
  const Tag = b.tag === 'h1' ? 'h1' : /^h[2-4]$/.test(b.tag) ? b.tag : 'p'
  return <Tag className={b.tag === 'li' ? 'bullet' : undefined}>{b.text}</Tag>
}
export default function Page({ name }) {
  const blocks = pages[name]
  if (!blocks) return <section className="title"><h1>{name.replaceAll('-', ' ')}</h1><p>This page has not been copied yet.</p><a className="btn" href="/contact-mega-engineering-epc-company/">Contact us</a></section>
  const groups = blocks.reduce((g, b) => { if (b.tag === 'h2' || !g.length) g.push([]); g.at(-1).push(b); return g }, [])
  return <div className="product">{groups.map((g, i) => <section key={i}>{g.map((b, j) => <Block key={j} b={b}/>)}</section>)}
    <section className="center"><a className="btn" href="/contact-mega-engineering-epc-company/">Talk to our engineers</a></section></div>
}
