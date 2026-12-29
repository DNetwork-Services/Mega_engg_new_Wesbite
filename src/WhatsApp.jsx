import { useState } from 'react'
const NUMBER = '918380006704'
const topics = ['Ethanol / distillery plant', 'CBG / biogas plant', 'ZLD / evaporation', 'CO₂ recovery', 'Other enquiry']
const url = topic => `https://wa.me/${NUMBER}?text=${encodeURIComponent(`Hello MEGA Engineering, I would like to discuss: ${topic}`)}`
export default function WhatsApp() {
  const [open, setOpen] = useState(false)
  return <div className="wa" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    {open && <div className="wa-card" role="dialog" aria-label="Chat on WhatsApp">
      <div className="wa-head"><strong>MEGA Engineering</strong><span>Monday to Saturday, 9 AM to 6 PM IST</span></div>
      <p>What would you like to discuss?</p>
      {topics.map((x,i) => <a key={x} href={url(x)} target="_blank" rel="noopener noreferrer" style={{ '--i':i }}>{x}</a>)}</div>}
    <button className="wa-toggle" aria-expanded={open} onClick={() => setOpen(!open)}><span aria-hidden="true">{open ? '✕' : '✆'}</span><b>WhatsApp</b></button></div>
}
