import { Link } from 'react-router-dom'
import useTitle from '../useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="wrap page">
      <h1>We can’t find that page</h1>
      <p className="lead">The model or address may have changed.</p>
      <div className="actions">
        <Link className="btn" to="/drying-cabinets">Drying cabinets</Link>
        <Link className="btn ghost" to="/ductable-dehumidifiers">Ductable dehumidifiers</Link>
      </div>
    </section>
  )
}
