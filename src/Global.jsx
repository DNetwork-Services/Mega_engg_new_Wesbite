import { t, lang, setLang } from './i18n.js'
import { clients } from './content.js'
import gb from 'flag-icons/flags/4x3/gb.svg'
import es from 'flag-icons/flags/4x3/es.svg'
import pt from 'flag-icons/flags/4x3/pt.svg'
import fr from 'flag-icons/flags/4x3/fr.svg'
import sa from 'flag-icons/flags/4x3/sa.svg'
import ru from 'flag-icons/flags/4x3/ru.svg'
const flags = import.meta.glob('/node_modules/flag-icons/flags/4x3/{in,ph,my,lk,ug,ke,tz,zm,eg,dz,us,mx,gt,ec,au}.svg', { eager:true, query:'?url', import:'default' })
const flag = c => flags[`/node_modules/flag-icons/flags/4x3/${c}.svg`]
const langs = [['en','English',gb],['es','Español',es],['pt','Português',pt],['fr','Français',fr],['ar','العربية',sa],['ru','Русский',ru]]
export function Languages() {
  const [, name, f] = langs.find(l => l[0] === lang)
  return <details className="lang" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false }}>
    <summary><img src={f} alt=""/>{name}</summary>
    <ul>{langs.map(([c,n,flagSrc]) => <li key={c}><button aria-pressed={lang===c} onClick={() => setLang(c)}><img src={flagSrc} alt=""/>{n}</button></li>)}</ul></details>
}
const regions = [['Asia','in ph my lk'],['Africa','ug ke tz zm eg dz'],['Americas','us mx gt ec'],['Oceania','au']]
const names = new Intl.DisplayNames([lang], { type:'region' })
export const Clients = () => <section id="clients"><h2>{t('Trusted by distillers in 15+ countries')}</h2>
  <div className="marquee" dir="ltr"><div>{[...clients,...clients].map((s,i) => <img key={i} src={s} alt={i<clients.length?'Client logo':''}/>)}</div></div>
  <h3 className="where">{t('Countries where our plants operate')}</h3>
  <div className="regions">{regions.map(([r,list]) => <div key={r}><h4>{t(r)}<b>{list.split(' ').length}</b></h4><ul>{list.split(' ').map(c => <li key={c}><img src={flag(c)} alt=""/>{names.of(c.toUpperCase())}</li>)}</ul></div>)}</div></section>
export const Reach = () => {
  const mail = m => <a href={`mailto:${m}@mega.tc`} dir="ltr">{m}@mega.tc</a>
  return <div className="reach">
    <div className="cta"><h2>{t('Get in touch')}</h2><p dir="ltr">Think Projects! Think MEGA!</p><a className="btn" href="/contact-mega-engineering-epc-company/">{t('Talk to our engineers')}</a></div>
    <dl>
      <div><dt>{t('Phone')}</dt><dd><a href="tel:+917276011520" dir="ltr">+91 72760 11520</a><a href="https://wa.me/918380006704">WhatsApp <bdi dir="ltr">+91 83800 06704</bdi></a></dd></div>
      <div><dt>{t('Email')}</dt><dd><span>{t('Sales')}</span>{mail('sales')}<span>{t('General')}</span>{mail('support')}</dd></div>
      <div><dt>{t('Vendors')}</dt><dd>{mail('purchase')}{mail('purchase.bo')}</dd></div>
      <div><dt>{t('Office')}</dt><dd>Speciality Business Center, A204, Baner - Balewadi Rd, Balewadi, Pune 411045, India<span>{t('Monday to Saturday, 9:00 AM to 6:00 PM')}</span></dd></div>
    </dl></div> }
