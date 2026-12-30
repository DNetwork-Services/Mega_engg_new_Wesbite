import { createRoot } from 'react-dom/client'
import { useState, useEffect } from 'react'
import Molecules from './Molecules.jsx'
import { SITE, lines, projects, cbg, clients, steps, countries } from './content.js'
import Insights from './Insights.jsx'
import About from './About.jsx'
import Plant, { Atmosphere } from './Plant.jsx'
import Page from './Page.jsx'
import { pageSlugs } from './slugs.js'
import './burst.js'
import Contact from './Contact.jsx'
import { t } from './i18n.js'
import { Languages, Clients, Reach } from './Global.jsx'
import Chat from './Chat.jsx'
import WhatsApp from './WhatsApp.jsx'
import { saved } from './posts.js'
import ProjectsPage from './ProjectsPage.jsx'
import HomeProjects from './HomeProjects.jsx'
import Maps from './Maps.jsx'
import './style.css'
const contact = `${SITE}/contact-mega-engineering-epc-company/`
const tilt = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*12}deg)` }
const flat = e => e.currentTarget.style.transform = ''

function Stats() { return <><section className="stats">{[['2010','established in Pune'],['100+','projects delivered'],['15+','countries'],['75+','clients'],['2,500 TPA','fabrication capacity']].map(([a,b])=><div key={b}><strong>{a}</strong>{b}</div>)}</section>
      <p className="cert">ISO 9001, ISO 14001 and ISO 45001 certified by TÜV NORD. Distillery projects from 5 to 300 KLPD.</p>
      </> }
function Lines() { return <section id="build"><h2>{t('What are you planning to build?')}</h2><div className="bento">
        {lines.map(([name,img,slug,d])=><a className="card" key={slug} href={`${slug}/`} onPointerMove={tilt} onPointerLeave={flat}><img src={img} alt="" loading="lazy"/><h3>{name}</h3><p>{d}</p></a>)}
      </div></section> }
function Process() { return <section><h2>{t('Our proven process')}</h2><ol className="pipe">{steps.map(([a,b],i)=><li key={a} style={{'--i':i}}><h3>{a}</h3><p>{b}</p></li>)}</ol></section> }
function Home() { return <><section className="hero">
        <video poster="assets/hero-poster-plant3.jpg" autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline><source src="assets/hero-video-plant3.mp4" type="video/mp4"/><source src="assets/hero-video-plant3-mobile.mp4" type="video/mp4"/></video>
        <Molecules/>
        <div><h1>{t('Process plants and equipment, engineered and built in-house')}</h1>
        <p>Turnkey engineering, proprietary process technology and in-house manufacturing for distillery, biofuel, biogas, CO₂ recovery and chemical process plants worldwide.</p>
        <a className="btn" href="business-lines/">{t('Explore business lines')}</a></div>
      </section>
      <Stats/><Plant/><Lines/><section className="cbg"><img className="oeko" src="assets/cbg/oekobit-logo.png" alt="OEKOBIT Group"/><h2>Compressed biogas plants with OEKOBIT, Germany</h2>
        <p>German biogas technology, delivered by MEGA as turnkey EPC projects for India, South East Asia and Africa. 280+ OEKOBIT projects, 97% or more methane in product CBG, 250 bar CBG to IS 16087.</p>
        <div className="row">{cbg.map(s=><img key={s} src={s} alt="OEKOBIT biogas plant" loading="lazy"/>)}</div>
        <a className="btn" href={`${SITE}/media/brochures/MEGA-OEKOBIT-CBG-Partnership-Brochure.pdf`}>Download brochure</a></section>
      <HomeProjects/><Process/><Clients/><Maps/>
    </> }
const Title = ({ h, p }) => <section className="title"><h1>{h}</h1><p>{p}</p></section>
const Cards = ({ items }) => <div className="grid">{items.map(([h,p]) => <div className="card text" key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>

function Careers() { return <>
  <Title h="Build your career on real EPC projects" p="Openings for process, mechanical and project engineers are listed on our careers portal."/>
  <section className="center"><a className="btn" href="https://mega.zohorecruit.in/jobs/Careers">View current openings</a></section></> }

function Faqs() { return <>
  <Title h="Frequently asked questions" p="Common questions about ethanol plant setup, project timelines, costs and our services."/>
  <section className="center"><p>[Placeholder: approved questions and answers to be added]</p><a className="btn" href="contact-mega-engineering-epc-company/">Ask us a question</a></section></> }

const routes = { '': Home, 'about-us': About, 'business-lines': () => <><Title h="Business lines" p="Engineering solutions for process industries."/><Lines/></>, projects: ProjectsPage, careers: Careers, faqs: Faqs, 'contact-mega-engineering-epc-company': Contact }
pageSlugs.forEach(n => { routes[n] = () => <Page name={n}/> })
const nav = [['', 'Home'], ['about-us', 'About'], ['business-lines', 'Business lines'], ['projects', 'Projects'], ['our-blogs-2', 'Insights'], ['careers', 'Careers'], ['faqs', 'FAQs']]

function Footer() { return <footer>
  <Reach/>
  <div className="cols">
    <div><img src="assets/mega-logo-light.png" alt="MEGA Engineering"/><p>Turnkey process plants and equipment for distillery, biofuel, biogas, CO₂ and chemical industries worldwide.</p>
      <p className="social"><a href="https://in.linkedin.com/company/mega-engineering">LinkedIn</a><a href="https://www.facebook.com/DistilleryPlants/">Facebook</a><a href="https://www.youtube.com/@megaengineering8904">YouTube</a></p></div>
    <div><h3>{t('Solutions')}</h3><ul>{lines.slice(0,6).map(([n,,slug]) => <li key={slug}><a href={`${slug}/`}>{t(n)}</a></li>)}</ul></div>
    <div><h3>{t('Company')}</h3><ul>{nav.slice(1).concat([['contact','Contact']]).map(([r,n]) => <li key={r}><a href={r ? `${r}/` : './'}>{t(n)}</a></li>)}</ul></div>
    
  </div>
  <div className="legal"><span>© 2026 MEGA EPC Projects Pvt. Ltd.</span><span>{[['privacy-policy','Privacy policy'],['terms-of-use','Terms of use'],['cookie-policy','Cookie policy']].map(([s,n]) => <a key={s} href={`${s}/`}>{t(n)}</a>)}</span></div>
</footer> }

const titles = { 'about-us':'About us', 'business-lines':'Business lines', projects:'Projects', 'our-blogs-2':'Insights', careers:'Careers', faqs:'FAQs', 'contact-mega-engineering-epc-company':'Contact' }
const about = {
  '':'MEGA Engineering, Pune: turnkey EPC for distillery, fuel ethanol, CO₂ recovery, biogas and CBG, evaporation, dryers and ZLD plants.',
  'about-us':'Mega Engineering is a Pune-based EPC company delivering turnkey ethanol, distillery and industrial plants.',
  projects:'MEGA Engineering project references: distilleries from 5 to 300 KLPD, bioethanol, biogas, evaporation and CO₂ plants.',
  'our-blogs-2':'Technical articles from MEGA Engineering on ethanol plants, biogas and CBG, CO₂ recovery, evaporation and ZLD.',
  downloads:'Download MEGA Engineering brochures and flyers.',
  'contact-mega-engineering-epc-company':'Contact Mega Engineering, Pune, for ethanol, distillery, biogas and process plant projects.'
}
function App() {
  const read = () => location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const show = () => { setRoute(read()); scrollTo({ top:0, behavior:'instant' }) }
    const click = e => {
      const a = e.target.closest('a')
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.origin !== location.origin) return
      const base = a.pathname.slice(import.meta.env.BASE_URL.length).split('/')[0]
      if (!(base in routes) && base !== 'our-blogs-2') return
      e.preventDefault(); history.pushState(null, '', a.pathname); show()
    }
    addEventListener('popstate', show); addEventListener('click', click)
    return () => { removeEventListener('popstate', show); removeEventListener('click', click) }
  }, [])
  useEffect(() => { const k = route.split('/')[0]; const t = titles[k] || saved.find(p => p.slug === k)?.title || (pageSlugs.includes(k) && k.replaceAll('-', ' ')); document.title = t ? `${t} | MEGA Engineering` : 'MEGA Engineering | Ethanol, CO₂, Biogas & Process Plant EPC' }, [route])
  useEffect(() => {
    document.querySelector('meta[name=description]').content = about[route.split('/')[0]] || about['']
    document.querySelector('link[rel=canonical]').href = `${SITE}/${route ? route + '/' : ''}`
  }, [route])
  const [base, slug] = route.split('/')
  const Page = base === 'our-blogs-2' ? Insights : routes[base] || Home
  return <><header><a href="./"><img src="assets/mega-logo-light.png" alt="MEGA Engineering"/></a><nav>{nav.map(([r,n]) => <a key={r} href={r ? `${r}/` : './'} aria-current={base===r?'page':undefined}>{t(n)}</a>)}<a className="btn" href="contact-mega-engineering-epc-company/">{t('Talk to our engineers')}</a><Languages/></nav></header>
    <Atmosphere/><Chat/><WhatsApp/><main key={route}><Page slug={slug}/></main><Footer/></>
}
createRoot(document.getElementById('root')).render(<App/>)
