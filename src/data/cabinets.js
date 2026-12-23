// Figures as printed in the SuperDry Totech catalogue (04-2019).
// rh = lowest level stated for the series; it places the series on the humidity scale.

const photos = {
  sdplus: '/images/cabinet-sdplus.webp',
  sd: '/images/cabinet-sd.webp',
  sdr: '/images/dry-room.webp',
}
const m = (model, ext, int, vol, kg, power, shelves) => ({ model, ext, int, vol, kg, power, shelves })
const big = '1190 × 1533 × 630'
const esd = 'ESD safe design (IEC 61340-5-1)'
const logger = 'Integrated data logger, Ethernet interface and free PC software'

// Page introduction, condensed from BioSense AirCare's own drying cabinet text.
export const cabinetIntro = {
  kicker: 'Totech SuperDry, Netherlands',
  tagline: 'Protecting critical components through precision moisture control',
  lead: 'Through our association with Totech of the Netherlands, we bring SuperDry drying cabinets to India. They protect moisture-sensitive components, semiconductors, PCBs, ICs and precision instruments from moisture damage, from compact laboratory cabinets to industrial storage and walk-in dry rooms.',
  why: 'Moisture absorbed during storage can harm soldering, reliability and long-term product quality. SuperDry cabinets hold a set low humidity, recover quickly after the door is opened, and record the conditions your parts were kept in.',
}

export const cabinetFeatures = [
  { title: 'Precision humidity control', text: 'Drying units hold a controlled low-humidity climate. High-performance models reach below 0.5% RH.' },
  { title: 'Desiccant drying', text: 'Maintenance-free drying units with built-in fans. Dynamic regeneration on selected models improves drying and cuts energy use.' },
  { title: 'Fast recovery', text: 'High-performance drying restores the set humidity quickly after a door opening, limiting moisture exposure during handling.' },
  { title: 'Precision sensors', text: 'Built-in sensors measure humidity and temperature continuously, so you can keep storage within defined limits.' },
  { title: 'Control, alarms and data logging', text: 'PLC control, touchscreens, programmable limits and humidity, temperature and door alarms on selected ranges, with logged climate history for traceability.' },
  { title: 'ESD-safe construction', text: 'Selected models offer electrostatic discharge protection to IEC 61340-5-1 for safe storage of sensitive electronics.' },
]

export const cabinetIndustries = [
  'Electronics manufacturing',
  'Semiconductor production',
  'Aerospace and defence',
  'Research laboratories',
]

export const cabinets = [
  {
    id: 'sdb', name: 'SDB series', kind: 'Entrance model', rh: 5, rhText: 'below 5% RH', recovery: '30 min to below 5% RH', sensor: '±5% RH', heat: 'None',
    text: 'Low-cost cabinets with the basic functions, for medium to long-term storage at constant low humidity.',
    features: ['Maintenance-free drying unit with integrated fan', esd, 'Humidity shown on a hygrometer', 'Coated shelves and lockable doors'],
    options: ['SMD reel rack', 'Honeycomb module for IC tubes', 'Additional shelves'],
    models: [
      m('SDB 151-40', '500 × 630 × 580', '490 × 560 × 530', '135 L', '37 kg', '24 W/h', 3),
      m('SDB 1104-40', '1200 × 1840 × 660', big, '1139 L', '155 kg', '24 W/h', 5),
      m('SDB 1106-40', '1200 × 1840 × 660', big, '1139 L', '155 kg', '24 W/h', 5),
    ],
  },
  {
    id: 'sd', name: 'SD series', kind: 'Robust design', rh: 2, rhText: 'dries to below 2% RH', recovery: '30 min to below 5% RH', sensor: '±3% RH', heat: 'Optional, to 40°C',
    text: 'The widest choice of sizes, with chrome steel shelves, a digital control panel and humidity and door alarms.',
    features: ['Maintenance-free U-2000 drying unit', esd, 'Storage and drying according to IPC standards', 'Two drying units on SD 1104, 1106 and 1704'],
    options: ['Automatic nitrogen unit', 'Heater (40°C)', 'Feeder rack'],
    models: [
      m('SD 151-21', '500 × 630 × 580', '490 × 560 × 530', '135 L', '37 kg', '35 W/h', 3),
      m('SD 302-21', '500 × 1127 × 640', '490 × 1124 × 594', '320 L', '68 kg', '35 W/h', 7),
      m('SD 502-21', '880 × 898 × 740', '870 × 830 × 702', '496 L', '70 kg', '35 W/h', 3),
      m('SD 702-21', '620 × 1840 × 768', '610 × 1533 × 735', '680 L', '152 kg', '35 W/h', 5),
      m('SD 1104-21', '1200 × 1840 × 760', big, '1139 L', '176 kg', '70 W/h', 5),
      m('SD 1106-21', '1200 × 1840 × 760', big, '1139 L', '176 kg', '70 W/h', 5),
      m('SD 1704-21', '1200 × 1840 × 960', '1190 × 1560 × 910', '1700 L', '197 kg', '70 W/h', 5),
    ],
  },
  {
    id: 'sdplus', name: 'SD+ series', kind: 'Precision drying', rh: 2, rhText: 'dries to below 2% RH', recovery: '30 min to below 5% RH', sensor: '±0.8% RH, ±0.2°C', heat: 'Optional, to 40°C',
    text: 'An upgraded SD cabinet with a high-precision sensor, built-in data logging and dynamic regeneration that cuts power use.',
    features: ['Maintenance-free U-2000 drying unit', esd, logger, 'Second drying unit on SD+ 1104 and 1106'],
    options: ['Heater (40°C)', 'Nitrogen', 'Alarm light', 'Additional shelves'],
    models: [
      m('SD+ 302-22', '500 × 1127 × 640', '490 × 1124 × 594', '320 L', '68 kg', '24 W/h', 7),
      m('SD+ 1104-22', '1200 × 1840 × 760', big, '1139 L', '176 kg', '48 W/h', 5),
      m('SD+ 1106-22', '1200 × 1840 × 760', big, '1139 L', '176 kg', '48 W/h', 5),
    ],
  },
  {
    id: 'hsd', name: 'HSD series', kind: 'Extra-fast drying', rh: 0.5, rhText: 'below 0.5% RH', recovery: '15 min to below 1% RH', sensor: '±0.8% RH, ±0.2°C', heat: 'Optional, to 40°C',
    text: 'A high-performance drying unit and precision sensor in a full-size cabinet.',
    features: ['Maintenance-free U-5000 drying unit', esd, logger, 'Humidity, temperature and door alarms'],
    options: ['Automatic nitrogen unit', 'Heater (40°C)', 'Alarm light'],
    models: [
      m('HSD 1104-52', '1200 × 1675 × 805', big, '1179 L', '189 kg', '58 W/h', 5),
      m('HSD 1106-52', '1200 × 1675 × 805', big, '1179 L', '189 kg', '58 W/h', 5),
      m('HSD 1704-52', '1200 × 1675 × 1105', '1190 × 1533 × 910', '1700 L', '197 kg', '58 W/h', 5),
    ],
  },
  {
    id: 'msd', name: 'MSD series', kind: 'Modular design', rh: 0.5, rhText: 'below 0.5% RH', recovery: '15 min to below 1% RH', sensor: '±0.8% RH, ±0.2°C', heat: 'Optional, to 40°C',
    text: 'Start with one cabinet and join add-on modules to it as your stock grows. One MSD 1222-54 holds 352 reels of 330 mm diameter and 8 mm thickness.',
    features: ['Maintenance-free U-5000 drying unit', esd, logger, 'Sliding shelves, castors and adjustable legs'],
    options: ['Passive MSD 1223 add-on cabinet', 'Additional drying unit', 'Automatic nitrogen unit', 'Convection module with heater (40°C)'],
    models: [
      m('MSD 1222-54', '840 × 2040 × 900', '830 × 1780 × 850/730', '1200 L', '140 kg', '30 W/h', 4),
      m('MSD 1223-00 add-on', '840 × 2040 × 900', '830 × 1780 × 850', '1255 L', '125 kg', '30 W/h', 4),
    ],
  },
  {
    id: 'xsd', name: 'XSD, XSDB and XSDV series', kind: 'High-end technology', rh: 0.5, rhText: 'below 0.5% RH', recovery: '10 min to below 0.5% RH', sensor: '±0.8% RH, ±0.2°C', heat: 'XSDB to 40°C, XSD to 60°C',
    text: 'Insulated cabinets that hold stable temperature and humidity curves. XSD adds a stainless steel body, interior lighting and sliding shelves; XSDV is made to measure.',
    features: ['Maintenance-free U-5000 drying unit', esd, logger, '4-inch touchscreen and powerful radial fan'],
    options: ['Drawers', '7-inch touchscreen', 'Heater to 60°C on XSDB'],
    models: [
      m('XSDB 701-54', '700 × 1930/2110 × 808', '544 × 1504 × 600', '490 L', '142 kg', '230 W/h (40°C)', 5),
      m('XSDB 1412-54', '1432 × 1930/2110 × 808', '1315 × 1504 × 685', '1390 L', '230 kg', '230 W/h (40°C)', 10),
      m('XSD 701-54', '700 × 1930/2110 × 808', '544 × 1504 × 600', '490 L', '142 kg', '230 W/h (40°C)', 5),
      m('XSD 1412-54', '1432 × 1930/2110 × 808', '1315 × 1504 × 685', '1390 L', '230 kg', '230 W/h (40°C)', 10),
      m('XSDV', 'Made to measure', 'Made to measure', '–', '–', '–', '–'),
    ],
  },
  {
    id: 'csd', name: 'CSD and CSDN series', kind: 'Fast active drying', rh: 0.5, rhText: 'below 0.5% RH (CSDN: below 5%)', recovery: '1 min to below 1% RH (CSDN: 15 min to below 5%)', sensor: '±0.8% RH, ±0.2°C', heat: 'Optional on CSD, to 40°C',
    text: 'For cabinets in heavy use. CSD comes with 5, 8 or 11 doors and U-7000 dryers; CSDN controls humidity with nitrogen.',
    features: ['7-inch touchscreen', esd, 'Data logger and Ethernet interface', 'Height-adjustable legs and ESD castors'],
    options: ['MES connection', 'SMD reel rack', 'Interior lighting', 'Three separate chambers on CSDN'],
    models: [
      m('CSDN 1106-16', '1200 × 1840 × 658', big, '1139 L', '≈170 kg', '≈15 W/h', 5),
      m('CSD 1005-76', '1510 × 1805 × 650', '1210 × 1610 × 620', '1040 L', '≈340 kg', '≈90 W/h', 5),
      m('CSD 1608-76', '2140 × 1805 × 650', '1840 × 1610 × 620', '1670 L', '≈460 kg', '≈110 W/h', 8),
      m('CSD 2211-76', '2770 × 1805 × 650', '2470 × 1610 × 620', '2250 L', '≈580 kg', '≈120 W/h', 11),
    ],
  },
  {
    id: 'xsdr', name: 'XSDR series', kind: 'MSL reset automation', rh: 1, rhText: 'dries to below 1% RH', recovery: '30 min to below 5% RH', sensor: '±0.8% RH, ±0.2°C', heat: 'To 60°C, per chamber',
    text: 'Two chambers with separate temperature, humidity and timers. It resets the floor life of components and tells you when they are ready to use again.',
    features: ['Maintenance-free U-2000 drying unit', esd, logger, 'MSL timers for each chamber'],
    options: ['SMD reel rack with reel support', 'Humidity and temperature alarm light'],
    models: [m('XSDR 702-24', '700 × 2060 × 850', '582 × 696 × 685', '260 L', '138 kg', '30 W/h per chamber', '2 per chamber')],
  },
  {
    id: 'xsdc', name: 'XSDC series', kind: 'Cooling and long-term storage', rh: 5, rhText: 'below 5% RH (XSDC 1412-54)', recovery: '30 min to below 5% RH (XSDC 1412-54)', sensor: '±0.8% RH, ±0.2°C (XSDC 1412-54)', heat: '',
    climate: '1412-54: 10°C below room. 601: 2 to 20°C',
    text: 'XSDC 1412-54 combines drying with cooling to 10°C below the room. XSDC 601 cools to between 2 and 20°C for materials such as solder paste, without drying.',
    features: ['Insulated cabinet body', esd, 'Forced air circulation', 'Data logger on XSDC 601-02 and 1412-54'],
    options: ['Drawers', '7-inch touchscreen', 'Humidity and temperature alarm light'],
    models: [
      m('XSDC 1412-54', '1432 × 1930/2110 × 808', '1315 × 1504 × 685', '1390 L', '255 kg', '790 W/h', 10),
      m('XSDC 601-01', '702 × 2060 × 672', '550 × 1526 × 579', '466 L', '113 kg', '60–100 W/h', 3),
      m('XSDC 601-02', '702 × 2060 × 672', '550 × 1526 × 579', '466 L', '113 kg', '60–100 W/h', 3),
    ],
  },
  {
    id: 'esda', name: 'ESDA series', kind: 'Transparent cabinets', rh: 2, rhText: 'dries to below 2% RH with drying unit', recovery: '30 min to below 5% RH with drying unit', sensor: '±3% RH (-21 models)', heat: 'None',
    text: 'Clear polycarbonate cabinets that keep contents in view. Models ending in -21 include a drying unit, digital control panel and alarms.',
    features: ['Polycarbonate cabinet body', 'ESD safe design', 'Lockable doors'],
    options: ['Nitrogen unit', 'Standalone U-4000 drying unit', 'ESD wheels', 'External signal lamp'],
    models: [
      m('ESDA 201-00', '574 × 750 × 517', '560 × 730 × 480', '200 L', '23 kg', '–', 2),
      m('ESDA 402-00', '574 × 1690 × 517', '560 × 1480 × 480', '400 L', '59 kg', '–', 5),
      m('ESDA 804-00', '1152 × 1690 × 517', '1120 × 1480 × 480', '800 L', '87 kg', '–', 10),
      m('ESDA 402-21', '574 × 1690 × 517', '560 × 1480 × 480', '400 L', '60 kg', '35 W/h', 5),
      m('ESDA 804-21', '1152 × 1690 × 517', '1120 × 1480 × 480', '800 L', '88 kg', '35 W/h', 10),
    ],
  },
  {
    id: 'sdr', name: 'SDR series', kind: 'Walk-in dry rooms', rh: 5, rhText: 'below 5% RH', recovery: 'Depends on room size', sensor: '±0.8% RH, ±0.2°C', heat: 'Optional, to 60°C',
    text: 'Dry rooms made to measure. Dimensions, colour, drying capacity and software are chosen for your application.',
    features: ['U-5000 or U-7000 drying units', 'Insulated wall panels', 'Integrated data logger and free PC software', 'Door, humidity and temperature alarm'],
    options: ['Heater with radial fan', 'Sight panels', '4 or 7-inch touchscreen'],
    models: [],
  },
].map((c) => ({ ...c, photo: photos[c.id] }))

export const gallery = [
  { id: 'sdplus', src: '/images/cabinet-sdplus.webp', alt: 'SuperDry SD+ six-door drying cabinet with touchscreen control', caption: 'SD+ series' },
  { id: 'sd', src: '/images/cabinet-sd.webp', alt: 'SuperDry SD six-door drying cabinet', caption: 'SD series' },
  { id: 'sdr', src: '/images/dry-room.webp', alt: 'SuperDry SDR walk-in dry room, open and closed', caption: 'SDR walk-in dry rooms' },
]

export const packaging = {
  name: 'SDV vacuum machines',
  text: 'Seal dried components in moisture barrier bags for storage or transport. A nitrogen unit is optional.',
  models: [
    ['SDV 26', '580 × 125 × 350', '310 mm', '10 m³/h', 'Timer', '60 kg'],
    ['SDV 36 basic', '450 × 210 × 460', '410 mm', '16 m³/h', 'Timer', '69 kg'],
    ['SDV 36', '450 × 210 × 460', '410 mm', '16 m³/h', 'Sensor', '70 kg'],
    ['SDV 46 basic', '650 × 210 × 475', '450 mm', '16 m³/h', 'Timer', '102 kg'],
    ['SDV 46', '650 × 210 × 475', '450 mm', '21 m³/h', 'Sensor', '105 kg'],
  ],
}

// Each row: 1% RH at 25, 40, 60°C, then 2% RH at 25, 40°C. d = days, h = hours.
const t = (s) => s.split(' ').map((x) => `${parseInt(x)} ${x.endsWith('h') ? 'hours' : 'days'}`)
export const mslLevels = ['2', '2a', '3', '4', '5', '5a']
export const dryingTimes = [
  { label: 'Up to 1.4 mm', rows: ['3d 36h 10h 8d 3d', '4d 2d 12h 9d 4d', '8d 3d 18h 12d 5d', '9d 4d 24h 15d 6d', '10d 5d 30h 17d 7d', '10d 6d 36h 22d 9d'].map(t) },
  { label: 'Over 1.4, up to 2.0 mm', rows: ['18d 8d 2d 25d 10d', '22d 10d 2d 30d 15d', '23d 11d 2d 35d 16d', '28d 14d 3d 40d 17d', '35d 16d 4d 50d 24d', '56d 18d 4d 67d 27d'].map(t) },
  { label: 'Over 2.0, up to 4.5 mm', rows: ['67d 20d 5d 80d 30d', '67d 22d 5d 80d 30d', '67d 22d 5d 80d 31d', '67d 22d 5d 80d 31d', '67d 22d 5d 80d 31d', '67d 22d 5d 80d 31d'].map(t) },
]
