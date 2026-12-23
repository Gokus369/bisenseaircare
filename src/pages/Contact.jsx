import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company, waLink } from '../data/company'
import useTitle from '../useTitle'

export default function Contact() {
  useTitle('Contact')
  const [params] = useSearchParams()
  const [f, setF] = useState({ name: '', org: '', product: params.get('product') || '', need: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const text = [
    'Hello BioSense AirCare,',
    f.need,
    f.product && `Product: ${f.product}`,
    `Name: ${f.name}`,
    f.org && `Company: ${f.org}`,
  ].filter(Boolean).join('\n')

  const send = (e) => {
    e.preventDefault()
    if (e.nativeEvent.submitter?.value === 'email') {
      const subject = 'Enquiry' + (f.product ? `: ${f.product}` : '')
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    } else {
      window.open(waLink(text), '_blank', 'noopener')
    }
  }
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.join(', '))}`

  return (
    <section className="wrap page contact">
      <div>
        <h1>Contact us</h1>
        <p className="lead">Tell us the room size or component type, and the temperature and humidity you need.</p>
        <form onSubmit={send}>
          <label>Your name<input required autoComplete="name" value={f.name} onChange={set('name')} /></label>
          <label>Company (optional)<input autoComplete="organization" value={f.org} onChange={set('org')} /></label>
          <label>Product (optional)<input value={f.product} onChange={set('product')} /></label>
          <label>What do you need?<textarea required rows="5" value={f.need} onChange={set('need')} /></label>
          <div className="actions">
            <button className="btn" value="whatsapp">Continue in WhatsApp</button>
            <button className="btn ghost" value="email">Continue in email</button>
          </div>
          <p className="note">This opens your own app with the message filled in. Nothing is sent until you press send there.</p>
        </form>
      </div>
      <aside>
        <h2>{company.contact}</h2>
        <p>{company.role}</p>
        <dl>
          <dt>Phone and WhatsApp</dt><dd><a href={`tel:+${company.phoneRaw}`}>{company.phone}</a></dd>
          <dt>WhatsApp</dt><dd><a href={`https://wa.me/${company.whatsapp2Raw}`}>{company.whatsapp2}</a></dd>
          {company.emails.map(([label, mail]) => (
            <div key={mail} className="mail-row"><dt>{label}</dt><dd><a href={`mailto:${mail}`}>{mail}</a></dd></div>
          ))}
          <dt>Office</dt>
          <dd>{company.name}<br />{company.address.map((l) => <span key={l}>{l}<br /></span>)}<a href={map}>Open in Google Maps</a></dd>
          <dt>GSTIN</dt><dd>{company.gst}</dd>
        </dl>
      </aside>
    </section>
  )
}
