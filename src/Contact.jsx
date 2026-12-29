import { useState } from 'react'
import Maps from './Maps.jsx'
const help = [
  ['⚗️','Sales & project enquiries','New plants, expansions, equipment and technical proposals.',['sales']],
  ['💬','General enquiries','Information about MEGA Engineering and our services.',['support']],
  ['🚚','Vendors & suppliers','Supplier registration, quotations and purchase matters.',['purchase','purchase.bo']]
]
export default function Contact() {
  const [state, setState] = useState({ busy:false, msg:'', ok:false })
  const send = async e => {
    e.preventDefault(); const form = e.target
    setState({ busy:true, msg:'Sending', ok:false })
    try {
      const r = await fetch('/api/contact.php', { method:'POST', body:new FormData(form) })
      const d = await r.json()
      if (r.ok) form.reset()
      setState({ busy:false, msg:d.message, ok:r.ok })
    } catch { setState({ busy:false, msg:'Could not send. Please email sales@mega.tc.', ok:false }) }
  }
  return <><section className="title"><h1>Contact MEGA Engineering</h1><p>Talk to our engineers about distillery, ethanol, CO₂ recovery, biogas, evaporation and process plant projects.</p></section>
    <section><h2>How can we help?</h2><div className="help">{help.map(([icon,h,p,mails],i) => <div key={h} style={{ '--i':i }}><i aria-hidden="true">{icon}</i><h3>{h}</h3><p>{p}</p>{mails.map(m => <a key={m} href={`mailto:${m}@mega.tc`}>{m}@mega.tc</a>)}{i === 0 && <><a href="tel:+917276011520">+91 72760 11520</a><a href="https://wa.me/918380006704">WhatsApp +91 83800 06704</a></>}</div>)}
      <div style={{ '--i':3 }}><i aria-hidden="true">🎓</i><h3>Careers</h3><p>See open positions and apply online.</p><a href="https://mega.zohorecruit.in/jobs/Careers">Careers portal</a></div></div></section>
    <section className="enquiry"><h2>Send us an enquiry <span className="plane" aria-hidden="true">✈️</span></h2><form onSubmit={send}>
      <label>Name<input name="name" autoComplete="name" required maxLength="100"/></label>
      <label>Email<input type="email" name="email" autoComplete="email" required maxLength="150"/></label>
      <label>Company<input name="company" autoComplete="organization" maxLength="150"/></label>
      <label>Country<input name="country" autoComplete="country-name" maxLength="80"/></label>
      <label>Enquiry type<select name="type"><option value="sales">Sales Enquiry</option><option value="general">General Enquiry</option><option value="vendor">Vendor Enquiry</option></select></label>
      <label>Phone<input type="tel" name="phone" autoComplete="tel" maxLength="30"/></label>
      <label className="wide">Message<textarea name="message" rows="6" required maxLength="4000"/></label>
      <input name="website" className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
      <label className="check wide"><input type="checkbox" name="consent" required/> <span>I agree that MEGA may use these details to reply to my enquiry. <a href="/privacy-policy/">Privacy policy</a></span></label>
      <button className="btn wide" disabled={state.busy}>{state.busy ? 'Sending' : 'Send enquiry'}</button><p role="status" className={`wide ${state.ok ? 'sent' : ''}`}>{state.msg}</p></form></section>
    <Maps/></>
}
