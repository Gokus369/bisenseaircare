export const company = {
  name: 'BioSense AirCare Pvt. Ltd.',
  tagline: 'The Temperature & RH specialist',
  certification: 'ISO 9001 - 2015 & CE certified company',
  dealer: 'Authorised dealer of SuperDry Totech, Netherlands',
  gst: '27AANCB6647A1ZN',
  contact: 'Sreesudhan V.',
  role: 'Director, Corporate Communications',
  phone: '+91 91754 28563',
  phoneRaw: '919175428563',
  whatsapp2: '+91 91751 64765',
  whatsapp2Raw: '919175164765',
  email: 'sreesudhanv@biosenseaircare.com',
  // The contact form's "Continue in email" button writes to these two only.
  enquiryEmails: ['sreesudhanv@biosenseaircare.com', 'info@biosenseaircare.com'],
  emails: [
    ['Super Admin', 'sreesudhanv@biosenseaircare.com'],
    ['Info Desk', 'info@biosenseaircare.com'],
    ['GeM', 'GeM_biosense@biosenseaircare.com'],
    ['Import / Export', 'import_export@biosenseaircare.com'],
  ],
  address: ['1382, 3rd Floor, Raji Nivas', 'Saswad Road, Pune 412308', 'Maharashtra, India'],
}

export const waLink = (text) =>
  `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(text)}`
