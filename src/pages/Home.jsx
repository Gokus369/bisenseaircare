import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cabinets } from '../data/cabinets'
import { ductable } from '../data/ductable'
import { company } from '../data/company'
import { asset } from '../asset'
import useTitle from '../useTitle'
import DryingTime from '../DryingTime'

const stops = [
  { rh: 0.5, label: '0.5%' },
  { rh: 1, label: '1%' },
  { rh: 2, label: '2%' },
  { rh: 5, label: '5%' },
  { rh: 40, label: '40%+' },
]

function HumidityScale() {
  const [rh, setRh] = useState(0.5)
  return (
    <section className="scale" aria-labelledby="scale-h">
      <div className="wrap">
        <h2 id="scale-h">How dry does it need to be?</h2>
        <p className="lead">Pick the relative humidity you need to reach.</p>
        <div className="ruler" role="group" aria-label="Relative humidity">
          {stops.map((s) => (
            <button key={s.rh} aria-pressed={rh === s.rh} onClick={() => setRh(s.rh)}>
              <b>{s.label}</b><span>RH</span>
            </button>
          ))}
        </div>
        <div className="scale-result" aria-live="polite">
          {rh === 40 ? (
            <Link className="scale-item wide" to="/ductable-dehumidifiers">
              <img src={asset('/images/901e.webp')} alt="" />
              <div>
                <h3>Ductable dehumidifiers</h3>
                <p>For whole rooms, including cleanrooms. {ductable.length} models that control humidity from 40 to 95% RH.</p>
              </div>
            </Link>
          ) : (
            cabinets.filter((c) => c.rh === rh).map((c) => (
              <Link key={c.id} className="scale-item" to={`/drying-cabinets/${c.id}`}>
                <div><h3>{c.name}</h3><p>{c.kind}</p></div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useTitle()
  return (
    <>
      <section className="hero">
        <img src={asset('/images/cabinet-sdplus.webp')} alt="SuperDry SD+ six-door drying cabinet with touchscreen control" fetchPriority="high" />
        <div className="wrap hero-copy">
          <img className="brand-mark" src={asset('/images/superdry-totech.png')} alt="Super Dry Totech EU, more than just dry air" width="583" height="269" />
          <p className="dealer">{company.dealer}</p>
          <h1>Dry air, held exactly where you need it</h1>
          <p>Drying cabinets for moisture-sensitive components, and ductable dehumidifiers for cleanrooms.</p>
          <div className="actions">
            <Link className="btn" to="/drying-cabinets">See drying cabinets</Link>
            <Link className="btn ghost" to="/ductable-dehumidifiers">See ductable units</Link>
          </div>
        </div>
      </section>
      <HumidityScale />
      <section className="wrap split">
        <div>
          <h2>Protect components before they reach the line</h2>
          <p>Moisture trapped in a component can damage it during soldering. As an authorised dealer of Totech in the Netherlands, we supply SuperDry cabinets that store and dry parts in ESD safe conditions, from a 135-litre cabinet to a walk-in dry room.</p>
          <Link className="more" to="/drying-cabinets">Compare all {cabinets.length} cabinet series</Link>
        </div>
        <img src={asset('/images/dry-room.webp')} alt="SuperDry SDR walk-in dry room, open and closed" loading="lazy" />
      </section>
      <section className="tint"><div className="wrap"><DryingTime /></div></section>
      <section className="wrap split flip">
        <div>
          <h2>Ductable dehumidifiers for cleanroom applications</h2>
          <p>Ceiling-mounted units keep the floor clear. The range runs from 200 to 8,500 m³/h, with drainage through a hose.</p>
          <Link className="more" to="/ductable-dehumidifiers">Filter the {ductable.length} models</Link>
        </div>
        <img src={asset('/images/503e.webp')} alt="DJDD-503E dehumidifier with round duct collars" loading="lazy" />
      </section>
      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Automation and IoT monitoring</h2>
            <p>Wireless temperature, humidity, energy and machine sensors with live dashboards and alerts. We are an authorised partner of Tranquility IoT &amp; Big Data Solutions (TIBS).</p>
            <Link className="more" to="/automation-iot">See IoT monitoring</Link>
          </div>
          <img src={asset('/images/iot/envisense-4g.webp')} alt="EnviSense 4G temperature and humidity sensor" loading="lazy" />
        </div>
      </section>
      <section className="closing">
        <div className="wrap">
          <h2>Tell us about your room or your components</h2>
          <p>Send the size, temperature and humidity you are working with, and we will help you choose.</p>
          <div className="actions">
            <Link className="btn light" to="/contact">Send your requirement</Link>
            <a className="btn outline" href={`tel:+${company.phoneRaw}`}>Call {company.phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
