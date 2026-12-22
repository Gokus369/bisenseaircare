import { iotSections, partner } from '../data/iot'
import { waLink } from '../data/company'
import { asset } from '../asset'
import useTitle from '../useTitle'

export default function Iot() {
  useTitle('Automation and IoT monitoring')
  return (
    <>
      <section className="wrap page">
        <h1>Automation and IoT monitoring</h1>
        <p className="lead">Wireless sensors, gateways and dashboards that watch temperature, humidity, energy use and machine condition, and alert you when something drifts.</p>
        <p className="dealer">{partner.line}</p>
        <nav className="jump" aria-label="On this page">
          {iotSections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        </nav>
      </section>
      {iotSections.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? 'iot tint' : 'iot'}>
          <div className="wrap iot-body">
            <div>
              <h2>{s.title}</h2>
              <p className="lead">{s.intro}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a className="btn" href={waLink(`Hello BioSense AirCare, I would like details on TIBS ${s.topic}.`)} target="_blank" rel="noopener noreferrer">
                Enquire on WhatsApp
              </a>
            </div>
            {s.images.length > 0 && (
              <div className={`iot-pics n${s.images.length}`}>
                {s.images.map((m) => <img key={m.src} src={asset(m.src)} alt={m.alt} loading="lazy" />)}
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  )
}
