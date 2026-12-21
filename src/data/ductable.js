// Figures as printed in the ceiling dehumidifier catalogue.
// cond A = 27°C 60% RH, B = 30°C 80% RH. Capacities are only comparable within one condition.
const PINT = 0.473176
const row = (id, cap, unit, cond, volts, kw, amps, air, noise, net, gross, dims, pack, conn, extra = {}) => ({
  id: id.toLowerCase(), model: `DJDD-${id}`, cap, unit, cond, volts, kw, amps, air, noise, net, gross, dims, pack, conn,
  litres: unit === 'pint' ? Math.round(cap * PINT) : cap,
  phase: volts.startsWith('380') ? '380 V' : '220 V',
  refrigerant: 'R410A',
  ...extra,
})

export const conditions = { A: '27°C, 60% RH', B: '30°C, 80% RH' }

// Read from the catalogue photographs, not from its tables.
export const connections = {
  round: 'Round duct collar',
  flange: 'Rectangular duct flange',
  grille: 'Grille or filter face',
}

export const ductable = [
  row('201E', 20, 'L', 'B', '220 V / 50 Hz', 0.3, 1.4, 200, 40, 18.5, 19.5, '700 × 310 × 210', '710 × 340 × 240', 'round', { refrigerant: 'R134a' }),
  row('502E', 30, 'L', 'B', '220 V / 50 Hz', 0.6, 2.8, 500, 48, 26, 37.5, '880 × 360 × 235', '910 × 415 × 355', 'round'),
  row('503E', 50, 'L', 'B', '220 V / 50 Hz', 0.6, 2.8, 500, 50, 29.3, 41.5, '458 × 737 × 325', '520 × 780 × 460', 'round'),
  // Catalogue prints the same net and gross weight (56 kg) for 901E, so gross is left out.
  row('901E', 90, 'L', 'B', '220 V / 50 Hz', 1.2, 5.5, 900, 50, 56, null, '625 × 940 × 472', '665 × 965 × 610', 'flange'),
  row('1301E', 130, 'L', 'B', '220 V / 50 Hz', 1.3, 5.9, 900, 50, 56, 71.5, '625 × 940 × 472', '680 × 965 × 610', 'flange', { img: '901e' }),
  row('1381E', 138, 'L', 'A', '220 V / 50 Hz', 1.5, 6.9, 1000, 60, 56, 74, '625 × 940 × 472', '680 × 980 × 620', 'flange'),
  row('1501E', 150, 'L', 'A', '220 V / 50 Hz', 1.8, 8.5, 1200, 60, 56, 74, '625 × 940 × 472', '680 × 980 × 620', 'flange'),
  row('1681E', 168, 'L', 'A', '380 V / 50 Hz', 3, 6, 2000, 60, 112, 145, '1100 × 940 × 500', '1160 × 1050 × 670', 'flange'),
  row('2481E', 240, 'L', 'B', '380 V / 50 Hz', 4, 8, 2400, 60, 112, 145, '1100 × 940 × 500', '1160 × 1050 × 670', 'flange'),
  row('3881E', 360, 'L', 'B', '380 V / 50 Hz', 5.5, 11, 3500, 65, 183, 240, '1490 × 1195 × 710', '1580 × 1280 × 900', 'flange'),
  row('4881E', 480, 'L', 'B', '380 V / 50 Hz', 6.5, 13, 4000, 65, 183, 240, '1490 × 1195 × 710', '1580 × 1280 × 900', 'flange', { img: '3881e' }),
  row('7281E', 720, 'L', 'B', '380 V / 50 Hz', 10, 20, 7000, 60, 283, 373, '1960 × 1200 × 700', '2000 × 1265 × 840', 'flange'),
  row('9681E', 960, 'L', 'B', '380 V / 50 Hz', 12, 24, 8500, 70, 300, 390, '1960 × 1200 × 700', '2000 × 1265 × 840', 'flange'),
  row('140', 140, 'pint', 'A', '220–240 V / 50 Hz', 1.25, 5.8, 950, 60, 48, 62, '700 × 540 × 435', '760 × 610 × 585', 'grille'),
  row('160', 160, 'pint', 'A', '220–240 V / 50 Hz', 1.35, 6.2, 1200, 60, 54, 70, '770 × 660 × 463', '820 × 690 × 600', 'grille'),
  row('230P', 230, 'pint', 'A', '220–240 V / 50 Hz', 1.6, 7.5, 1500, 60, 77, 95, '870 × 770 × 478', '930 × 870 × 620', 'grille', { dry: true }),
  row('350P', 350, 'pint', 'A', '220–240 V / 50 Hz', 2.2, 10.1, 2000, 65, 105, 142, '1100 × 820 × 605', '1150 × 890 × 775', 'grille', { dry: true }),
  row('500P', 500, 'pint', 'A', '220–240 V / 50 Hz', 2.7, 12, 2800, 65, 140, 175, '1300 × 800 × 713', '1430 × 870 × 900', 'grille', { dry: true }),
  row('500PL', 500, 'pint', 'A', '220 V / 50 Hz', 2.7, 12, 2800, 65, 158, null, '1750 × 800 × 495', null, 'grille', { dry: true, note: 'A low-profile body: 495 mm high, against 713 mm for the DJDD-500P.' }),
  row('500PC', 500, 'pint', 'A', '220–240 V / 50 Hz', 3, 13.6, 2000, 65, 140, null, '1400 × 930 × 820', null, 'grille', { dry: true, heatAir: 1500, note: 'Heat leaves through its own air outlet, separate from the dried air.' }),
  row('15E', 720, 'pint', 'A', '380 V / 50 Hz', 4.9, 11.5, 4500, 70, 250, 320, '1850 × 1060 × 793', '1915 × 1125 × 945', 'grille'),
].map((p) => ({ ...p, image: `/images/${p.img || p.id}.webp` }))

export const capLabel = (p) => (p.unit === 'pint' ? `${p.cap} pint/day` : `${p.cap} L/day`)
