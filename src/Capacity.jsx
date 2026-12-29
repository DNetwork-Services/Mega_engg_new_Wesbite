import { useEffect, useRef, useState } from 'react'
export default function Capacity({ refs }) {
  const ref = useRef(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let frame, start
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setP(1)
      const tick = now => { start ??= now; const x = Math.min((now - start) / 2200, 1); setP(1 - (1 - x) ** 3); if (x < 1) frame = requestAnimationFrame(tick) }
      frame = requestAnimationFrame(tick)
    }, { threshold: .05 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return <div ref={ref} className="capacity">{refs.map(([n, where, d], i) =>
    <div key={n} className={p ? 'go' : ''} style={{ '--i':i }}>
      <div className="tank" aria-hidden="true"><i style={{ height:`${p * Math.max(n / 300 * 100, 8)}%` }}/></div>
      <div><strong>{Math.round(n * p)}<small> KLPD</small></strong><h3>{where}</h3><p>{d}</p></div>
    </div>)}</div>
}
