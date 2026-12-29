import { Clients } from './Global.jsx'
import Capacity from './Capacity.jsx'
const refs = `300|India, under execution|Cane juice and C molasses: fermentation, distillation, dehydration, evaporation and CPU
250|India, repeat order|Cane juice and molasses: fermentation, distillation and dehydration
150|Tanzania, under execution|Molasses and corn: grain plant, ENA distillation, dehydration and DDGS dryers
125|Philippines, repeat order|C molasses: fermentation, distillation and dehydration
110|Ecuador|C molasses: fermentation, distillation, dehydration and storage
100|India|Corn and rice: grain milling, liquefaction, distillation, dehydration and DDGS dryer
75|India|Cane juice and molasses: ENA distillation, biogas, evaporation and CPU
60|Mexico|C molasses: fermentation and ENA distillation
30|Uganda|C molasses: ENA distillation, dehydration, biogas and evaporation
20|Australia|Wheat and corn: liquefaction, fermentation, distillation and dehydration
10|Egypt|C molasses: ENA distillation and utilities`.split('\n').map(r => r.split('|'))
const featured = [
 ['distillation-plant-2','Codana S.A., Ecuador','110 KLPD bioethanol plant on C molasses: fermentation, distillation, dehydration, storage and utilities.'],
 ['p-uganda-distillation','Victoria Sugar Ltd, Uganda','30 KLPD molasses distillery with ENA distillation and dehydration, plus a 600 m³/day biogas and evaporation plant (repeat order).'],
 ['p-vmc-night','Victoria Milling Corporation, Philippines','125 KLPD bioethanol plant on C molasses: fermentation, distillation and dehydration. A repeat-order client.'],
 ['p-terna-1','Terna Sugar, India','80 KLPD ENA plant: distillation, evaporation and biogas.']
]
const why = [['Proprietary Process Technology','Our own fermentation, distillation and dehydration technologies (MEGA-Swift, Continuo, Eficiente, Pure+ and PSA) are designed for local feedstock and conditions.'],['Our Own Manufacturing Works','2,500+ tonnes per year fabrication capacity near Pune, 2 km from ICD Talegaon, with road links to JNPT port for export.'],['Certified Quality','ISO 9001, ISO 14001 and ISO 45001 certified by TÜV NORD. ASNT Level III inspectors. Third-party inspection by TÜV, Lloyd’s Register, Bureau Veritas, SGS or DNV on request.'],['One Partner, One Point of Contact','From technology and engineering to manufacturing, erection, commissioning and after-sales service.']]
const deliver = [['Technology & licensing','Process design matched to your feedstock and product.'],['Engineering','Detailed engineering in 2D and 3D, from layout to piping.'],['Manufacturing & inspection','In-house fabrication under a project-specific quality plan.'],['Erection & commissioning','Site supervision through to handover.'],['After-sales support','Service, upgrades and expansions.']]
export default function ProjectsPage() { return <div className="proj">
  <section className="title"><h1>Projects Delivered Across International Markets</h1><p>Distilleries from 5 to 300 KLPD, bioethanol, biogas, evaporation and CO₂ plants, engineered, built and commissioned by MEGA Engineering for clients in India, Africa, the Americas and Asia.</p></section>
  <section className="stats">{[['2010','Established in Pune, India'],['100+','Projects delivered'],['15+','Countries'],['75+','Clients, many with repeat orders'],['2,500 TPA','In-house fabrication capacity']].map(([a,b]) => <div key={b}><strong>{a}</strong>{b}</div>)}</section>
  <section><h2>Featured Projects</h2><div className="featured">{featured.map(([img,name,d]) => <figure key={img}><img src={`assets/photos/${img}.jpg`} alt={`${name}: ${d}`} loading="lazy"/><figcaption><h3>{name}</h3><p>{d}</p></figcaption></figure>)}</div></section>
  <section><h2>Distilleries from 5 KLPD to 300 KLPD</h2><p className="lead">Proven on cane juice, molasses and grain. A selection of plants delivered and under execution.</p>
    <Capacity refs={refs}/></section>
  <Clients/>
  <section><h2>Why MEGA</h2><div className="refs">{why.map(([h,d]) => <div key={h}><h3>{h}</h3><p>{d}</p></div>)}</div></section>
  <section><h2>How We Deliver</h2><ol className="pipe">{deliver.map(([h,d],i) => <li key={h} style={{ '--i':i }}><h3>{h}</h3><p>{d}</p></li>)}</ol></section>
</div> }
