// Products of Tranquility IoT & Big Data Solutions (TIBS), as described in
// "TIBS Products & Services 2025". BioSense AirCare is an authorised partner.
// Only what the deck states is listed here; no figures have been added.

export const partner = {
  name: 'Tranquility IoT & Big Data Solutions (TIBS)',
  line: 'Authorised partner of Tranquility IoT & Big Data Solutions (TIBS)',
}

const img = (file, alt) => ({ src: `/images/iot/${file}.webp`, alt })

export const iotSections = [
  {
    id: 'temperature-humidity',
    title: 'Temperature and humidity monitoring',
    topic: 'temperature and humidity monitoring',
    intro: 'Wireless sensors stream temperature and humidity in real time. You set limits for each reading and get an alert in the app, by email or by SMS when one is crossed.',
    points: [
      'EnviSense 4G: LTE (4G) sensor with built-in GPS',
      'EnviSense Wi-Fi: wireless temperature and humidity watcher',
      'LHT: ambient light, temperature and humidity in one plug-in sensor',
      'Suited to cleanrooms, dry storage, server rooms, cold storage and refrigerated trucks',
    ],
    images: [
      img('envisense-4g', 'EnviSense 4G temperature and humidity sensor with antenna and probe'),
      img('envisense-wifi', 'EnviSense Wi-Fi temperature and humidity sensor'),
      img('lht', 'LHT light, humidity and temperature sensor in its wall mount'),
    ],
  },
  {
    id: 'building',
    title: 'Duct and building sensors',
    topic: 'duct and building automation sensors',
    intro: 'Wireless sensors for air-handling systems and plant rooms, reporting to the same dashboard as everything else.',
    points: [
      'Differential pressure across a duct, to follow airflow and detect frozen coils',
      'Temperature and humidity inside the duct',
      'Water temperature in supply, return, condenser and boiler lines',
      'Leak and drip-pan monitoring, and flood detection',
      'Water tank level, with automatic refilling',
    ],
    images: [],
  },
  {
    id: 'energy',
    title: 'Energy monitoring with eWatch',
    topic: 'eWatch energy monitoring',
    intro: 'eWatch is a retrofit energy monitoring kit. It clamps onto an existing panel or machine in under 15 minutes.',
    points: [
      'Split-core clamp-on current sensors for up to 100, 200, 400, 600 or 1000 A per phase',
      'More than 40 energy readings, including current, voltage, power, power factor and kWh',
      'Shows when each machine runs idle, runs loaded or is switched off',
      'Flags frequent current and voltage spikes as an early warning for electrical maintenance',
      'A wireless adaptor turns existing smart energy meters into connected meters',
      'Sends data over Wi-Fi, BLE, Zigbee, LoRa, 4G/5G, Ethernet or Modbus TCP/RTU',
    ],
    images: [
      img('ewatch-meter', 'eWatch energy meter panel with three-phase display'),
      img('ewatch-kit', 'Wireless smart meter kit with three clamp-on current sensors'),
    ],
  },
  {
    id: 'machines',
    title: 'Machine condition sensors',
    topic: 'machine condition monitoring sensors',
    intro: 'Sensors fitted to motors, pumps and tanks warn you of a failing part before the machine stops.',
    points: [
      'Vibration sensors that pick up imbalance and failing bearings',
      'Motor fin temperature, to catch a faulty coil or bearing',
      'Oil temperature, clamp-on or in the pipe',
      'Fluid pressure, replacing manual checks of analogue gauges',
      'Tank level, motor speed (RPM) and high-temperature infrared sensors',
      'LPG leak, smoke, CO and CO₂ sensors',
    ],
    images: [img('iiot-sensors', 'TIBS vibration, oil temperature, pressure, motor fin temperature and level sensors')],
  },
  {
    id: 'connect',
    title: 'Connecting existing equipment',
    topic: 'IoT gateways and adaptors for existing equipment',
    intro: 'Plug-in adaptors and gateways bring equipment you already own onto one wireless network, whatever protocol it speaks.',
    points: [
      'Adaptors for Modbus TCP/RTU, BACnet, SNMP, OPC and NO/NC contacts, sending over Wi-Fi, Zigbee, BLE or LoRa',
      'Multiport Gen Board controller: up to five sensors, with Wi-Fi, BLE and GPS built in, and plug-in Zigbee, LoRa, 2G/4G or NB-IoT',
      'Runs from mains power or from an optional solar module with battery',
      'Patented IoT gateway that handles mixed protocols and makes decisions on site, even when the internet connection is down',
      'SensEye dashboard with live readings, hourly to monthly summaries and alerts',
      'Encrypted sensors, TLS authentication and secure MQTT between gateway and dashboard',
    ],
    images: [
      img('gateway', 'TIBS IoT gateway and controller boards'),
      img('genboard', 'Multiport Gen Board wireless controller'),
      img('senseye', 'SensEye dashboard showing three-phase current readings'),
    ],
  },
]
