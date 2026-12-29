import { useState } from 'react'
// Fixed answers taken from the website. No AI service, no API key, no running cost.
const answers = [
  [/ethanol|distill|klpd|ena/i, 'We deliver distillery and fuel ethanol plants from 5 to 300 KLPD on cane juice, molasses and grain.', '/fuel-ethanol/'],
  [/cbg|biogas|oekobit/i, 'We build CBG plants in partnership with OEKOBIT, Germany.', '/cbg-technology-partnership-oekobit/'],
  [/zld|zero liquid|effluent/i, 'We supply Zero Liquid Discharge systems to treat wastewater and recover water.', '/zero-liquid-discharge-system/'],
  [/co2|co₂|carbon/i, 'We build plants to capture, purify and liquefy CO₂ from fermentation.', '/co2-recovery-plants/'],
  [/project|reference|countr/i, 'MEGA has delivered 100+ projects in 15+ countries.', '/projects/'],
  [/job|career|vacanc/i, 'See our current openings.', '/careers/'],
  [/contact|phone|email|address/i, 'Call +91 72760 11520 or email sales@mega.tc.', '/contact-mega-engineering-epc-company/']
]
export default function Chat() {
  const [open, setOpen] = useState(false), [log, setLog] = useState([{ text:'Hello. Ask about ethanol, CBG, ZLD, CO₂ plants or our projects.' }])
  const [lead, setLead] = useState(false), [status, setStatus] = useState('')
  const ask = q => { const hit = answers.find(([re]) => re.test(q)); setLog(l => [...l, { text:q, me:true }, hit ? { text:hit[1], href:hit[2] } : { text:'Our engineers can answer that. Use “Request a call back” below.' }]) }
  const submit = e => { e.preventDefault(); const q = new FormData(e.target).get('q').trim(); if (q) ask(q); e.target.reset() }
  const send = async e => { e.preventDefault(); setStatus('Sending')
    try { const r = await fetch('/api/contact.php', { method:'POST', body:new FormData(e.target) }); setStatus((await r.json()).message) }
    catch { setStatus('Could not send. Please email sales@mega.tc.') } }
  return <div className="chat">
    {open && <div className="chat-box" role="dialog" aria-label="MEGA assistant">
      <div className="chat-log" aria-live="polite">{log.map((m,i) => <p key={i} className={m.me ? 'me' : ''}>{m.text} {m.href && <a href={m.href}>Read more</a>}</p>)}
        {lead && <form onSubmit={send}><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Email" required/><textarea name="message" placeholder="Your requirement and phone number" required/>
          <label><input type="checkbox" name="consent" required/> I agree MEGA may use these details to reply.</label><button className="btn">Send</button><p role="status">{status}</p></form>}</div>
      <div className="chips">{['Ethanol plants','CBG plants','Projects','Contact'].map(c => <button key={c} onClick={() => ask(c)}>{c}</button>)}<button onClick={() => setLead(true)}>Request a call back</button></div>
      <form className="ask" onSubmit={submit}><input name="q" placeholder="Type your question" aria-label="Your question"/><button className="btn">Ask</button></form></div>}
    <button className="btn chat-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : '💬 Ask MEGA'}</button></div>
}
