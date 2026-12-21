import { useState } from 'react'
import { dryingTimes, mslLevels } from './data/cabinets'

export default function DryingTime() {
  const [thick, setThick] = useState(0)
  const [msl, setMsl] = useState(2)
  const v = dryingTimes[thick].rows[msl]
  const rows = [
    ['1% RH', '60°C', v[2]],
    ['1% RH', '40°C', v[1]],
    ['1% RH', '25°C', v[0]],
    ['2% RH', '40°C', v[4]],
    ['2% RH', '25°C', v[3]],
  ]
  return (
    <div className="drying">
      <div>
        <h2>How long will drying take?</h2>
        <p>Choose the package thickness and moisture sensitivity level (MSL).</p>
        <label>
          Body thickness
          <select value={thick} onChange={(e) => setThick(+e.target.value)}>
            {dryingTimes.map((d, i) => <option key={d.label} value={i}>{d.label}</option>)}
          </select>
        </label>
        <label>
          MSL
          <select value={msl} onChange={(e) => setMsl(+e.target.value)}>
            {mslLevels.map((l, i) => <option key={l} value={i}>{l}</option>)}
          </select>
        </label>
      </div>
      <div>
        <table aria-live="polite">
          <thead><tr><th>Humidity</th><th>Temperature</th><th>Drying time</th></tr></thead>
          <tbody>
            {rows.map(([rh, temp, time]) => (
              <tr key={rh + temp}><td>{rh}</td><td>{temp}</td><td><strong>{time}</strong></td></tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          From the SuperDry Totech reference table. The 1% figures apply to the HSD, MSD and XSD series, the 2% figures to SDB, SD, SD+ and ESDA. Check them against your component’s own requirements.
        </p>
      </div>
    </div>
  )
}
