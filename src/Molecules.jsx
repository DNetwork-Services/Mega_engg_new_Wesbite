import { useEffect, useRef } from 'react'
const C = ['#38e8d0', 2], O = ['#ff5d73', 2], H = ['#e8f6ff', 1]
const kinds = [
  { name:'C₂H₅OH', atoms:[[C,-22,6],[C,2,-8],[O,26,6],[H,42,-4],[H,-38,-4],[H,2,-28]], bonds:[[0,1],[1,2],[2,3],[0,4],[1,5]] },
  { name:'CO₂', atoms:[[O,-26,0],[C,0,0],[O,26,0]], bonds:[[0,1],[1,2]] },
  { name:'CH₄', atoms:[[C,0,0],[H,-20,-14],[H,20,-14],[H,-14,20],[H,16,18]], bonds:[[0,1],[0,2],[0,3],[0,4]] }
]
export default function Molecules() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, id, mouse = { x:-999, y:-999 }, list = []
    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio
      g.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)
      list = Array.from({ length: Math.min(22, w / 55 | 0) }, (_, i) => ({ k:kinds[i%3], x:Math.random()*w, y:Math.random()*h, vx:Math.random()-.5, vy:Math.random()-.5, a:Math.random()*6, s:.5+Math.random()*.6 }))
      if (still) draw()
    }
    const draw = () => {
      g.clearRect(0,0,w,h)
      for (const m of list) {
        const dx = m.x-mouse.x, dy = m.y-mouse.y, d = Math.hypot(dx,dy)
        if (d < 140 && d) { m.x += dx/d*2; m.y += dy/d*2 }
        if (!still) { m.x = (m.x+m.vx*.6+w)%w; m.y = (m.y+m.vy*.6+h)%h; m.a += .004 }
        g.save(); g.translate(m.x,m.y); g.rotate(m.a); g.scale(m.s,m.s); g.globalAlpha = .7
        g.strokeStyle = '#7fb6ff'; g.lineWidth = 2
        for (const [i,j] of m.k.bonds) { g.beginPath(); g.moveTo(m.k.atoms[i][1],m.k.atoms[i][2]); g.lineTo(m.k.atoms[j][1],m.k.atoms[j][2]); g.stroke() }
        for (const [[col,r],x,y] of m.k.atoms) { g.fillStyle = g.shadowColor = col; g.shadowBlur = 14; g.beginPath(); g.arc(x,y,r*4,0,7); g.fill() }
        g.shadowBlur = 0; g.fillStyle = '#9cc7e8'; g.fillText(m.k.name,-14,40); g.restore()
      }
      if (!still) id = requestAnimationFrame(draw)
    }
    const move = e => { const r = cv.getBoundingClientRect(); mouse = { x:e.clientX-r.left, y:e.clientY-r.top } }
    addEventListener('resize', size); addEventListener('pointermove', move); size(); if (!still) draw()
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" />
}
