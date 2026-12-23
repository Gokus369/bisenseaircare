import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ductable, conditions, connections, capLabel } from '../data/ductable'
import { asset } from '../asset'
import useTitle from '../useTitle'
import NotFound from './NotFound'

const fmt = (n) => n.toLocaleString('en-IN')

const photos = [
  ['/images/ductable/greenhouse.webp', 'TASS dehumidifier hung from a greenhouse roof, ducted over the crops', 'Greenhouses'],
  ['/images/ductable/lab.webp', 'TASS dehumidifier above the ceiling grid of a research laboratory', 'Laboratories'],
  ['/images/ductable/cleanroom.webp', 'Ducted TASS dehumidifier mounted on the ceiling of a pharmaceutical cleanroom', 'Cleanrooms'],
  ['/images/ductable/operating-theatre.webp', 'Ducted TASS dehumidifier on the ceiling of a hospital operating theatre', 'Operating theatres'],
]

function Photos() {
  return (
    <div className="in-use">
      {photos.map(([src, alt, label]) => (
        <figure key={src}><img src={asset(src)} alt={alt} loading="lazy" /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  )
}

export function DuctableList() {
  useTitle('Ductable dehumidifiers for cleanrooms')
  const [air, setAir] = useState(0)
  const [phase, setPhase] = useState('')
  const [conn, setConn] = useState('')
  const list = ductable
    .filter((p) => p.air >= air && (!phase || p.phase === phase) && (!conn || p.conn === conn))
    .sort((a, b) => a.air - b.air)
  const reset = () => { setAir(0); setPhase(''); setConn('') }
  return (
    <>
      <section className="wrap page">
        <h1>Ductable dehumidifiers for cleanroom applications</h1>
        <p className="lead">Ceiling-mounted units that control room humidity between 40 and 95% RH, at 5 to 38°C. Filtration and room pressure stay with your air-handling system.</p>
        <Photos />
      </section>
      <section className="wrap">
        <div className="filters">
          <label>
            Airflow, at least
            <select value={air} onChange={(e) => setAir(+e.target.value)}>
              {[0, 500, 1000, 2000, 4000, 7000].map((v) => <option key={v} value={v}>{v ? `${fmt(v)} m³/h` : 'Any'}</option>)}
            </select>
          </label>
          <label>
            Power supply
            <select value={phase} onChange={(e) => setPhase(e.target.value)}>
              <option value="">Any</option><option value="220 V">220 V</option><option value="380 V">380 V</option>
            </select>
          </label>
          <label>
            Air connection
            <select value={conn} onChange={(e) => setConn(e.target.value)}>
              <option value="">Any</option>
              {Object.entries(connections).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <p aria-live="polite">{list.length} of {ductable.length} models</p>
        </div>
        {list.length ? (
          <div className="grid">
            {list.map((p) => (
              <Link className="unit" key={p.id} to={`/ductable-dehumidifiers/${p.id}`}>
                <h2>{p.model}</h2>
                <dl>
                  <div><dt>Airflow</dt><dd>{fmt(p.air)} m³/h</dd></div>
                  <div><dt>Removes</dt><dd>{capLabel(p)}</dd></div>
                  <div><dt>Rated at</dt><dd>{conditions[p.cond]}</dd></div>
                </dl>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No model matches all three choices.</p>
            <button className="btn" onClick={reset}>Clear filters</button>
          </div>
        )}
        <p className="note">Units are rated at one of two test conditions. Compare capacities only between models with the same rating, because a unit removes more water from warmer, damper air.</p>
      </section>
    </>
  )
}

export function DuctableDetail() {
  const { id } = useParams()
  const p = ductable.find((x) => x.id === id)
  return p ? <Unit p={p} /> : <NotFound />
}

function Unit({ p }) {
  useTitle(p.model)
  const near = ductable
    .filter((x) => x.cond === p.cond && x.id !== p.id)
    .sort((a, b) => Math.abs(a.litres - p.litres) - Math.abs(b.litres - p.litres))
    .slice(0, 3)
  const spec = [
    ['Dehumidifying capacity', `${capLabel(p)}${p.unit === 'pint' ? ` (about ${p.litres} L/day)` : ''} at ${conditions[p.cond]}`],
    ['Circulating airflow', `${fmt(p.air)} m³/h`],
    p.heatAir && ['Heat dissipation airflow', `${fmt(p.heatAir)} m³/h`],
    ['Air connection', connections[p.conn]],
    ['Supply voltage', p.volts],
    ['Power consumption', `${p.kw} kW`],
    ['Current draw', `${p.amps} A`],
    ['Humidity control range', '40 to 95% RH'],
    ['Working temperature', '5 to 38°C'],
    ['Drainage', 'Hose connection'],
    ['Refrigerant', p.refrigerant],
    ['Noise', `Up to ${p.noise} dB`],
    ['24 V dry contacts', p.dry ? 'Included' : 'Optional'],
    ['Dimensions, L × W × H', `${p.dims} mm`],
    p.pack && ['Packed size', `${p.pack} mm`],
    ['Net weight', `${p.net} kg`],
    p.gross && ['Gross weight', `${p.gross} kg`],
  ].filter(Boolean)
  return (
    <section className="wrap page">
      <Link className="back" to="/ductable-dehumidifiers">All ductable dehumidifiers</Link>
      <div className="unit-top">
        <div className="pic"><img src={asset(p.image)} alt={`${p.model} dehumidifier`} /></div>
        <div>
          <h1>{p.model}</h1>
          <p className="lead">Ceiling-mounted dehumidifier with {fmt(p.air)} m³/h airflow. Removes {capLabel(p)} at {conditions[p.cond]}.</p>
          {p.note && <p>{p.note}</p>}
          <p>Voltage and frequency can be customised to order.</p>
          <Link className="btn" to={`/contact?product=${p.model}`}>Ask for a quote</Link>
        </div>
      </div>
      {p.id === '350p' && <Photos />}
      <h2>Specifications</h2>
      <table className="spec"><tbody>{spec.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table>
      <h2>Closest in capacity</h2>
      <ul className="near">
        {near.map((n) => (
          <li key={n.id}><Link to={`/ductable-dehumidifiers/${n.id}`}>{n.model}</Link><span>{capLabel(n)}, {fmt(n.air)} m³/h</span></li>
        ))}
      </ul>
    </section>
  )
}
