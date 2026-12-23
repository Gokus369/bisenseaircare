import { Link, useParams } from 'react-router-dom'
import { cabinets, gallery, packaging, cabinetIntro, cabinetFeatures, cabinetIndustries } from '../data/cabinets'
import { company } from '../data/company'
import { asset } from '../asset'
import useTitle from '../useTitle'
import DryingTime from '../DryingTime'
import NotFound from './NotFound'

function Table({ label, head, rows }) {
  return (
    <div className="scroll" tabIndex="0" role="region" aria-label={label}>
      <table>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}><th scope="row">{first}</th>{rest.map((x, i) => <td key={i}>{x}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function CabinetList() {
  useTitle('SuperDry drying cabinets')
  return (
    <>
      <section className="wrap page">
        <img className="brand-mark" src={asset('/images/superdry-totech.png')} alt="Super Dry Totech EU, more than just dry air" width="583" height="269" />
        <p className="kicker">{cabinetIntro.kicker}</p>
        <h1>SuperDry drying cabinets</h1>
        <p className="tagline">{cabinetIntro.tagline}</p>
        <p className="lead">{cabinetIntro.lead}</p>
        <p>{cabinetIntro.why}</p>
        <p className="dealer">{company.name} is an authorised Totech dealer.</p>
        <div className="gallery">
          {gallery.map((g) => (
            <Link key={g.id} to={`/drying-cabinets/${g.id}`} className={g.id === 'sdr' ? 'wide' : ''}>
              <img src={asset(g.src)} alt={g.alt} />
              <span>{g.caption}</span>
            </Link>
          ))}
        </div>
        <h2 className="caps-title">Technology and engineering</h2>
        <div className="caps">
          {cabinetFeatures.map((f) => (
            <div key={f.title} className="cap"><h3>{f.title}</h3><p>{f.text}</p></div>
          ))}
        </div>
        <h2 className="caps-title">Where it is used</h2>
        <ul className="chips">{cabinetIndustries.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section className="wrap series">
        <h2>Product series</h2>
        {cabinets.map((c) => (
          <Link className="series-row" key={c.id} to={`/drying-cabinets/${c.id}`}>
            <div><h2>{c.name}</h2><p className="kind">{c.kind}</p><p>{c.text}</p></div>
            <dl>
              <dt>Humidity</dt><dd>{c.rhText}</dd>
              <dt>Recovery after door opening</dt><dd>{c.recovery}</dd>
            </dl>
          </Link>
        ))}
      </section>
      <section className="tint"><div className="wrap"><DryingTime /></div></section>
      <section className="wrap page">
        <h2>{packaging.name}</h2>
        <p className="lead">{packaging.text}</p>
        <Table label="Vacuum machine specifications" head={['Model', 'Chamber (mm)', 'Seal length', 'Vacuum pump', 'Control', 'Weight']} rows={packaging.models} />
      </section>
      <section className="wrap page">
        <div>
          <h2>Dry Tower automated storage</h2>
          <p>Up to four drawer cabinets with a 5-axis gripper that stores and retrieves reels and trays at below 5% RH. A standard interface connects it to your MES.</p>
          <Link className="more" to="/contact?product=Dry%20Tower">Ask about the Dry Tower</Link>
        </div>
      </section>
    </>
  )
}

export function CabinetDetail() {
  const { id } = useParams()
  const c = cabinets.find((x) => x.id === id)
  return c ? <Series c={c} /> : <NotFound />
}

function Series({ c }) {
  useTitle(c.name)
  const facts = [
    ['Humidity', c.rhText],
    ['Recovery after door opening', c.recovery],
    ['Sensor accuracy', c.sensor],
    c.climate ? ['Cooling', c.climate] : ['Heating', c.heat],
  ]
  return (
    <>
      <section className={c.photo ? 'detail-hero' : 'detail-hero solo'}>
        <div>
          <Link className="back" to="/drying-cabinets">All drying cabinets</Link>
          <h1>{c.name}</h1>
          <p className="kind">{c.kind}</p>
          <p className="lead">{c.text}</p>
          <Link className="btn" to={`/contact?product=${encodeURIComponent('SuperDry ' + c.name)}`}>Ask for a quote</Link>
        </div>
        {c.photo && <img src={asset(c.photo)} alt={c.name} />}
      </section>
      <section className="wrap page">
        <dl className="facts">{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        {c.models.length > 0 && (
          <>
            <h2>Models</h2>
            <Table
              label={`${c.name} specifications`}
              head={['Model', 'Outside W × H × D (mm)', 'Inside W × H × D (mm)', 'Capacity', 'Weight', 'Power', 'Shelves']}
              rows={c.models.map((r) => [r.model, r.ext, r.int, r.vol, r.kg, r.power, r.shelves])}
            />
          </>
        )}
        <div className="two">
          <div><h2>Features</h2><ul>{c.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
          <div><h2>Options</h2><ul>{c.options.map((f) => <li key={f}>{f}</li>)}</ul></div>
        </div>
      </section>
    </>
  )
}
