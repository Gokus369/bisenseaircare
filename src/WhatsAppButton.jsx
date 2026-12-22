import { useLocation } from 'react-router-dom'
import { waLink } from './data/company'
import { cabinets } from './data/cabinets'
import { ductable } from './data/ductable'

// The message names whatever the visitor is looking at.
function messageFor(pathname) {
  const [section, id] = pathname.split('/').filter(Boolean)
  const cabinet = section === 'drying-cabinets' && cabinets.find((c) => c.id === id)
  const unit = section === 'ductable-dehumidifiers' && ductable.find((p) => p.id === id)
  let topic = 'your products'
  if (cabinet) topic = `the SuperDry ${cabinet.name}`
  else if (unit) topic = `the ${unit.model} ductable dehumidifier`
  else if (section === 'drying-cabinets') topic = 'your drying cabinets'
  else if (section === 'ductable-dehumidifiers') topic = 'your ductable dehumidifiers for cleanrooms'
  else if (section === 'automation-iot') topic = 'TIBS automation and IoT monitoring'
  return `Hello BioSense AirCare, I would like details and a price for ${topic}.`
}

export default function WhatsAppButton() {
  const { pathname } = useLocation()
  return (
    <a className="wa" href={waLink(messageFor(pathname))} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M3.5 20.5l1.3-4.4A8.7 8.7 0 1 1 8 19.3z" />
        <path d="M9 8.2c-.9 2.6 3.300 7 6.200 6.400l.7-1.500-2-1.100-.9.900c-1-.4-1.900-1.300-2.300-2.300l.9-.9-1-2z" fill="currentColor" stroke="none" />
      </svg>
      <span>WhatsApp us</span>
    </a>
  )
}
