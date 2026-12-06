export const site = {
  name: 'MediPulse Worldwide',
  short: 'MediPulse',
  phone: '+880 1710-375885',
  phoneHref: 'tel:+8801710375885',
  whatsapp: '8801710375885',
  email: 'inquiry@medipulseworldwide.com',
  address: 'UTC Tower, 19th floor, 8 Panthapath, Dhaka-1215, Bangladesh',
  hours: [
    ['Monday – Saturday', '9:00 am – 8:00 pm'],
    ['Sunday', '10:00 am – 6:00 pm'],
    ['Helpline', 'Open 24 hours, every day'],
  ],
  stats: [
    { value: '100+', label: 'partner hospitals' },
    { value: '500+', label: 'specialist doctors' },
    { value: '1,000+', label: 'patients guided' },
    { value: '24/7', label: 'coordinator on call' },
  ],
  languages: ['English', 'বাংলা', 'العربية'],
};

export function whatsappLink(text) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { label: 'Treatments', to: '/treatments' },
  { label: 'Hospitals', to: '/hospitals' },
  { label: 'Doctors', to: '/doctors' },
  {
    label: 'Countries',
    children: [
      { label: 'India', to: '/destinations/india' },
      { label: 'Thailand', to: '/destinations/thailand' },
      { label: 'Turkey', to: '/destinations/turkey' },
      { label: 'Malaysia', to: '/destinations/malaysia' },
      { label: 'Singapore', to: '/destinations/singapore' },
    ],
  },
  {
    label: 'Services',
    children: [
      { label: 'Online doctor consultation', to: '/online-consultation' },
      { label: 'Health check-up packages', to: '/health-checkups' },
      { label: 'Air ambulance', to: '/air-ambulance' },
      { label: 'Medical visa help', to: '/visa' },
      { label: 'Treatment cost calculator', to: '/cost-calculator' },
      { label: 'Track my case', to: '/track' },
    ],
  },
  { label: 'How it works', to: '/how-it-works' },
];
