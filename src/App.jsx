import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { asset } from './asset'
import { company, waLink } from './data/company'
import Home from './pages/Home'
import { CabinetList, CabinetDetail } from './pages/Cabinets'
import { DuctableList, DuctableDetail } from './pages/Ductable'
import Contact from './pages/Contact'
import Iot from './pages/Iot'
import { partner } from './data/iot'
import NotFound from './pages/NotFound'
import WhatsAppButton from './WhatsAppButton'

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label="BioSense AirCare Pvt. Ltd. home">
          <img src={asset('/images/logo-mark.png')} alt="TASS" width="635" height="436" />
          <span className="brand-tag">Protecting what matters most</span>
          <span className="brand-text">
            <span className="brand-name">BioSense AirCare <span className="nw">Pvt. Ltd.</span></span>
            <span className="brand-line">‘{company.tagline}’</span>
            <span className="brand-cert">ISO 9001 - 2015 &amp; CE certified company</span>
          </span>
        </Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          <NavLink to="/drying-cabinets">Drying cabinets</NavLink>
          <NavLink to="/ductable-dehumidifiers">Ductable dehumidifiers</NavLink>
          <NavLink to="/automation-iot">Automation &amp; IoT</NavLink>
          <NavLink to="/contact">Contact us</NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <strong>{company.name}</strong>
          <p>{company.tagline}</p>
          <p>{company.certification}</p>
          <p>{company.dealer}</p>
          <p>{partner.line}</p>
        </div>
        <address>{company.address.map((l) => <span key={l}>{l}</span>)}</address>
        <div className="foot-links">
          <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
          <a href={waLink('Hello BioSense AirCare')}>WhatsApp</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>GSTIN {company.gst}</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drying-cabinets" element={<CabinetList />} />
          <Route path="/drying-cabinets/:id" element={<CabinetDetail />} />
          <Route path="/ductable-dehumidifiers" element={<DuctableList />} />
          <Route path="/ductable-dehumidifiers/:id" element={<DuctableDetail />} />
          <Route path="/automation-iot" element={<Iot />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
