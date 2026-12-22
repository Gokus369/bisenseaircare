// Gives every route its own index.html so direct links and refreshes work on static hosts.
import { copyFileSync, mkdirSync } from 'node:fs'
import { cabinets } from '../src/data/cabinets.js'
import { ductable } from '../src/data/ductable.js'

const routes = [
  'contact', 'drying-cabinets', 'ductable-dehumidifiers', 'automation-iot',
  ...cabinets.map((c) => `drying-cabinets/${c.id}`),
  ...ductable.map((p) => `ductable-dehumidifiers/${p.id}`),
]
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`${routes.length} route pages written`)
