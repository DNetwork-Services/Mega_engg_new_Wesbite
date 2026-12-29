const places = [
  ['Corporate Office, Pune','Speciality Business Center, A204, Baner - Balewadi Rd, Balewadi, Pune, Maharashtra 411045','Speciality+Business+Center,+Baner+-+Balewadi+Rd,+Balewadi,+Pune,+Maharashtra+411045','https://maps.app.goo.gl/qDJyUwLuz1FP1hdUA'],
  ['Workshop, Talegaon Dabhade','Talegaon Dabhade, Jadhavwadi, Pune, Maharashtra 410507','Jadhavwadi,+Talegaon+Dabhade,+Pune,+Maharashtra+410507','https://maps.app.goo.gl/P9XkR1yzuTTSPBxQ9']
]
export default function Maps() { return <section><h2>Find us</h2><div className="maps">{places.map(([name,address,q,link],i) =>
  <figure key={name} style={{ '--i':i }}><div className="map"><iframe title={`Map: ${name}`} src={`https://maps.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><span className="radar" aria-hidden="true"><i/><i/><i/></span></div>
    <figcaption><h3><span className="pin" aria-hidden="true">📍</span> {name}</h3><p>{address}</p><a className="btn" href={link} target="_blank" rel="noopener noreferrer">Get directions</a></figcaption></figure>)}</div></section> }
