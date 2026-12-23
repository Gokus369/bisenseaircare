import { iotSections, partner, intro, capabilities, industries } from '../data/iot'
import { waLink } from '../data/company'
import { asset } from '../asset'
import useTitle from '../useTitle'

export default function Iot() {
  useTitle('Automation and IoT monitoring')
  return (
    <>
      <section className="wrap page">
        <p className="kicker">{intro.kicker}</p>
        <h1>Automation and IoT monitoring</h1>
        <p className="tagline">{intro.tagline}</p>
        <p className="lead">{intro.lead}</p>
        <p className="dealer">{partner.line}</p>
        <h2 className="caps-title">What we offer</h2>
        <div className="caps">
          {capabilities.map((c) => (
            <a key={c.title} className="cap" href={`#${c.to}`}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </a>
          ))}
        </div>
        <h2 className="caps-title">Industries we support</h2>
        <ul className="chips">{industries.map((x) => <li key={x}>{x}</li>)}</ul>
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
