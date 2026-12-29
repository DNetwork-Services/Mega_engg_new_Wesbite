import { useEffect, useState } from 'react'
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const steps = [
  ['Feedstock preparation', 'Molasses, cane juice or grain is prepared. Grain is milled and liquefied first.'],
  ['Fermentation', 'Yeast converts sugars into alcohol and releases CO₂.'],
  ['Distillation', 'Columns separate alcohol from the fermented wash. Spent wash leaves from the bottom.'],
  ['Dehydration', 'Molecular sieves remove the remaining water to make anhydrous ethanol.'],
  ['Ethanol storage', 'Fuel ethanol is stored, ready for dispatch.']
]
// [path, colour, step index]
const streams = [
  ['M130 210H200', '#c98a3d', 0], ['M300 210H390', '#d8b04a', 1], ['M430 80V50H530V250H560', '#3ee6c4', 2],
  ['M610 210H700', '#4aa8ff', 3], ['M780 210H850', '#4aa8ff', 4],
  ['M250 110V45H130', '#e8f6ff', 1], ['M430 320V385H560', '#ff7b72', 2], ['M690 385H800', '#ff7b72', 2]
]
const Box = ({ i, on, pick, children, x, label }) => <g className={`unit ${on === i ? 'on' : ''}`} onClick={() => pick(i)}>{children}<text x={x} y="345">{label}</text></g>

export default function Plant() {
  const [on, setOn] = useState(0)
  const [auto, setAuto] = useState(!still())
  useEffect(() => { if (!auto) return; const t = setInterval(() => setOn(n => (n + 1) % steps.length), 3500); return () => clearInterval(t) }, [auto])
  const pick = i => { setOn(i); setAuto(false) }
  const u = { on, pick }
  return <section className="plant"><h2>From feedstock to fuel ethanol</h2><div>
  <svg viewBox="0 0 1000 440" role="group" aria-label="Ethanol plant process flow">
    {streams.map(([d, c, i]) => <g key={d} className={i === on ? 'live' : 'idle'}><path d={d} className="pipe-wall"/><path d={d} className="pipe-flow" style={{ stroke:c }}/>
      {!still() && [0,1,2].map(k => <circle key={k} r="6" fill={c}><animateMotion dur="2.4s" begin={`${k*.8}s`} repeatCount="indefinite" path={d}/></circle>)}</g>)}
    <Box {...u} i={0} x={80} label="Feedstock"><path className="vessel" d="M30 120H130V220L95 280H65L30 220Z"/><path className="liquid" d="M36 170H124V217L92 272H68L36 217Z"/></Box>
    <Box {...u} i={1} x={250} label="Fermentation"><rect className="vessel" x="200" y="110" width="100" height="180" rx="36"/><rect className="liquid" x="206" y="170" width="88" height="114" rx="28"/>
      {[0,1,2,3,4].map(k => <circle key={k} className="bub" cx={220+k*15} cy="270" r={3+k%3} style={{ '--rise':'-100px', animationDelay:`${k*.6}s` }}/>)}</Box>
    <Box {...u} i={2} x={430} label="Distillation"><rect className="vessel" x="390" y="80" width="80" height="240" rx="26"/>{[120,155,190,225,260].map(y => <path key={y} className="tray" d={`M398 ${y}H462`}/>)}
      {[0,1,2,3].map(k => <circle key={k} className="bub" cx={405+k*17} cy="300" r="4" style={{ '--rise':'-200px', animationDelay:`${k*.8}s` }}/>)}</Box>
    <Box {...u} i={3} x={655} label="Molecular sieves">{[560,655].map((x,k) => <g key={x}><rect className="vessel" x={x} y="130" width="50" height="160" rx="24"/><rect className={`bed bed${k}`} x={x+8} y="165" width="34" height="95" rx="8"/></g>)}<path className="pipe-wall" d="M610 210H655"/></Box>
    <Box {...u} i={4} x={905} label="Ethanol storage"><rect className="vessel" x="850" y="140" width="110" height="150" rx="14"/><rect className="fill" x="856" y="146" width="98" height="138" rx="9"/></Box>
    <g className="side"><text x="80" y="50">CO₂ recovery</text><rect className="vessel" x="560" y="360" width="130" height="50" rx="24"/><text x="625" y="432">Evaporation</text><rect className="vessel" x="800" y="360" width="130" height="50" rx="24"/><text x="865" y="432">Biogas / ZLD</text></g>
  </svg></div>
  <div className="stepbar">{steps.map(([n], i) => <button key={n} aria-pressed={on === i} onClick={() => pick(i)}>{i+1}. {n}</button>)}</div>
  <p className="caption" key={on}>{steps[on][1]}</p></section>
}
export const Atmosphere = () => <div className="air" aria-hidden="true">{Array.from({length:14},(_,i) => <i key={i} style={{ left:`${(i*37)%100}%`, width:8+i%4*7, height:8+i%4*7, animationDuration:`${14+i%5*4}s`, animationDelay:`-${i*2.3}s` }}/>)}</div>
