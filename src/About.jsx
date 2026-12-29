import { useEffect, useRef, useState } from 'react'
const P = n => `assets/photos/${n}.jpg`

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: .1 })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</div>
}
const Head = ({ h, p }) => <Reveal className="head"><h2>{h}</h2>{p && <p>{p}</p>}</Reveal>
const Shots = ({ list }) => <Reveal className="row">{list.map(([src,alt]) => <figure key={src}><img src={src} alt={alt}/><figcaption>{alt}</figcaption></figure>)}</Reveal>

const values = [['Reliable','We honour our commitments and build lasting confidence through consistency and accountability.','team-tank-workshop-sm'],['Responsible','We take ownership of our decisions, actions and their impact on people and the environment.','team-annual-function-sm'],['Committed','We approach every responsibility with dedication, professionalism and a focus on long-term relationships.','team-annual-function-2-sm']]
const journey = [['2010','Company foundation','Founded in Pune with a focus on distillery engineering and services.'],['2013','International expansion','Project activity grew into the Philippines and Southeast Asia.'],['2016','Private limited company','Became MEGA EPC Projects Pvt. Ltd.'],['2017','Business diversification','Expanded into BioCNG and zero liquid discharge.'],['2025','Portfolio development','EPC, engineered equipment and modular plant offerings.'],['2026','Global technology partnership','Partnership with OEKOBIT, Germany, for CBG plants.']]
const leaders = [['Mithil Mane','Founder & Managing Director','mithil-mane','Over 24 years of engineering experience, guiding MEGA since 2010.','mithilmane'],['Ajay Kulkarni','Director','ajay-kulkarni','Over 30 years in operations management and project delivery.','ajay-kulkarni-171a17443'],['Avinash Kadam','Director','avinash-kadam','Chemical engineer with over 25 years in technical development and innovation.'],['Brijesh Budhe','Director','brijesh-budhe','Over 20 years in project execution, process optimisation and customer relations.','brijesh-budhe-487b077']]
const team = [['30','Mechanical engineers'],['20','Chemical engineers'],['5','Electrical and automation engineers'],['4','Civil engineers'],['3','Alcohol technologists'],['12','Workshop staff'],['60','Workshop contract crew, including 22 welders and 14 fitters'],['18','Sales, purchase, finance, HR and administration']]
const works = [['40,000 sq ft','Manufacturing works'],['20,000 sq ft','Covered shop floor'],['2,500+ TPA','Fabrication capacity'],['3 EOT cranes','2 × 10 t and 1 × 7.5 t, 9 m hook height'],['2 km','From ICD Talegaon, with links to JNPT port'],['NDT area','Radiography, ultrasonic, dye penetrant and magnetic particle testing']]
const certs = [['ISO 9001:2015','Quality management, TÜV NORD'],['ISO 14001:2015','Environmental management, TÜV NORD'],['ISO 45001:2018','Health and safety, TÜV NORD'],['ASME “U” Stamp','Pressure vessels, authorised October 2026']]
const Tiles = ({ items }) => <Reveal className="tiles">{items.map(([a,b]) => <div key={b}><strong>{a}</strong><span>{b}</span></div>)}</Reveal>

export default function About() { return <div className="about">
  <section className="banner"><img src={P('p-yedeshwari-aerial')} alt="Aerial view of a MEGA ethanol plant"/><div><h1>Built on expertise. Driven by purpose.</h1><p>An engineering organisation shaped by its people, guided by its values and committed to a sustainable future.</p></div></section>
  <section className="split"><Reveal><h2>An organisation built on engineering and trust</h2><p>Headquartered in Pune, India, MEGA Engineering is an engineering and manufacturing company serving industrial customers across domestic and international markets.</p><p>Multidisciplinary engineers, manufacturing specialists and project management teams work under one corporate structure.</p></Reveal>
    <Reveal><img className="photo" src={P('mega-workshop-talegaon-sm')} alt="MEGA manufacturing works, Talegaon"/></Reveal></section>
  <section><Head h="What MEGA stands for"/><Reveal className="tiles big"><div><strong>Our vision</strong><span>To be the most trusted global partner for high-efficiency process plants, built for a sustainable future.</span></div><div><strong>Our mission</strong><span>To fulfil our vision through the highest standards of engineering and manufacturing, technological innovation, precise and accountable delivery, and responsible, sustainable solutions that create lasting value.</span></div></Reveal>
    <Reveal className="grid">{values.map(([h,p,img]) => <div className="card" key={h}><img src={P(img)} alt=""/><h3>{h}</h3><p>{p}</p></div>)}</Reveal></section>
  <section><Head h="Milestones that shaped MEGA"/><ol className="timeline">{journey.map(([y,h,p]) => <li key={y}><Reveal><strong>{y}</strong><h3>{h}</h3><p>{p}</p></Reveal></li>)}</ol></section>
  <section><Head h="The people behind MEGA"/><Reveal className="grid">{leaders.map(([n,r,img,d,li]) => <div className="card leader" key={n}><img src={`assets/team/${img}.jpg`} alt={n}/><h3>{n}</h3><p><b>{r}</b><br/>{d}</p>{li && <p><a href={`https://www.linkedin.com/in/${li}/`}>LinkedIn profile</a></p>}</div>)}</Reveal></section>
  <section><Head h="The team that makes MEGA" p="Engineers, technologists, fabricators and project specialists, from the Pune design office to the Talegaon shop floor and sites around the world."/><Tiles items={team}/><Shots list={[[P('team-brewery-skid-sm'),'Brewery process skid'],[P('structure-erection-sm'),'Erection on site'],[P('shed-construction-2-sm'),'Team at work']]}/></section>
  <section><Head h="Built to engineer. Equipped to deliver." p="Engineering, fabrication, assembly and quality inspection in one facility near Pune."/><Shots list={[['assets/hero-2.jpg','Fabrication bay'],[P('mega-workshop-talegaon-sm'),'Talegaon works'],[P('brewery-tanks-sm'),'Assembly bay']]}/><Tiles items={works}/></section>
  <section><Head h="Credentials you can trust" p="Project-specific quality plans, with inspection by our ASNT-certified QA team and leading third-party agencies."/><Tiles items={certs}/><Shots list={[[P('award-eepc-sm'),'EEPC India Awards'],[P('award-iess-sm'),'India Engineering Sourcing Show'],[P('award-philsutech-sm'),'PHILSUTECH 63rd National Convention']]}/></section>
  <section className="center"><h2>Get to know MEGA better</h2><a className="btn" href="/contact-mega-engineering-epc-company/">Get in touch</a></section>
</div> }
