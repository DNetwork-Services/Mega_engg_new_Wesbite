import { t } from './i18n.js'
import { projects } from './content.js'
export default function HomeProjects() { return <section id="projects"><h2>{t('Real engineering, real projects')}</h2>
  <div className="showcase">{projects.map(([title, client, text, shots]) =>
    <figure key={client}><img src={shots[0].replace('-sm.jpg', '.jpg')} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = shots[0] }} alt={`${title}, ${client}`} loading="lazy"/>
      <b>{title}</b><figcaption><h3>{client}</h3><p>{text}</p></figcaption></figure>)}</div>
  <p className="center"><a className="btn" href="/projects/">{t('Projects')}</a></p></section> }
