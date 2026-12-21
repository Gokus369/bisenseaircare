import { useEffect } from 'react'

const base = 'BioSense AirCare | Drying cabinets and ductable dehumidifiers'
export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | BioSense AirCare` : base
  }, [title])
}
