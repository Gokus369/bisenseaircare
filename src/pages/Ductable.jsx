import { Link, Navigate } from 'react-router-dom'
import { waLink } from '../data/company'
import { asset } from '../asset'
import useTitle from '../useTitle'

const photos = [
  ['/images/ductable/greenhouse.webp', 'TASS dehumidifier hung from a greenhouse roof, ducted over the crops', 'Agriculture research centre'],
  ['/images/ductable/lab.webp', 'TASS dehumidifier above the ceiling grid of a research laboratory', 'R&D labs'],
  ['/images/ductable/cleanroom.webp', 'Ducted TASS dehumidifier mounted on the ceiling of a pharmaceutical cleanroom', 'Pharmaceutical cleanrooms'],
  ['/images/ductable/operating-theatre.webp', 'Ducted TASS dehumidifier on the ceiling of a hospital operation theatre', 'Operation theatre'],
]

export function DuctableList() {
  useTitle('Ductable dehumidifiers for cleanrooms')
  return (
    <section className="wrap page">
      <h1>Ductable dehumidifiers for cleanroom applications</h1>
      <p className="lead">Control room humidity between 40 and 95% RH, at 5 to 38°C. Filtration and room pressure stay with your air-handling system.</p>
      <div className="in-use">
        {photos.map(([src, alt, label]) => (
          <figure key={src}><img src={asset(src)} alt={alt} loading="lazy" /><figcaption>{label}</figcaption></figure>
        ))}
      </div>
      <div className="enquire">
        <h2>Find the right unit for your room</h2>
        <p>Tell us the room size, the humidity you need to hold and your power supply, and we will recommend a unit and send a quote.</p>
        <div className="actions">
          <Link className="btn" to="/contact?product=Ductable%20dehumidifier">Ask for a quote</Link>
          <a className="btn ghost" href={waLink('Hello BioSense AirCare, I would like a ductable dehumidifier recommendation and price.')} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

// Model pages were removed; old links land on the ductable page.
export function DuctableDetail() {
  return <Navigate to="/ductable-dehumidifiers" replace />
}
