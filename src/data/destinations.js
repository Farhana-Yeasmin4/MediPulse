import { asset } from '../asset';
// Indicative travel facts for patients flying from Dhaka. Confirm before publishing.
export const destinations = [
  {
    slug: 'india',
    name: 'India',
    code: 'DEL',
    flag: 'in',
    image: asset('/images/cities/india.webp'),
    flight: '1–2.5 hrs direct',
    visa: '3–5 working days',
    visaType: 'Medical visa (MV) + attendant visa (MX)',
    cities: ['Delhi NCR', 'Kolkata', 'Chennai', 'Mumbai', 'Bengaluru', 'Hyderabad'],
    from: 4500,
    summary:
      'The most travelled route for Bangladeshi patients. Short flights, familiar food and language, and some of Asia’s busiest transplant, cardiac and cancer centres at the lowest prices in the region.',
    strengths: ['Organ transplants', 'Cardiac surgery', 'Cancer care', 'Joint replacement', 'IVF'],
    goodToKnow: [
      'Hospitals issue a visa invitation letter within 1–3 days of accepting your case.',
      'Up to two attendants can travel on medical attendant (MX) visas.',
      'Organ transplants need Law Ministry and MOFA clearance in Bangladesh first. We prepare the file.',
    ],
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    code: 'BKK',
    flag: 'th',
    image: asset('/images/cities/thailand.webp'),
    flight: '2.5 hrs direct',
    visa: '5–7 working days',
    visaType: 'Non-immigrant medical visa',
    cities: ['Bangkok', 'Phuket', 'Chiang Mai'],
    from: 6500,
    summary:
      'Hotel-like private hospitals with international patient floors, interpreters on staff and very short waiting times. A strong choice for check-ups, cardiac care and complex diagnostics.',
    strengths: ['Executive check-ups', 'Cardiology', 'Orthopaedics', 'Fertility', 'Cosmetic surgery'],
    goodToKnow: [
      'The embassy asks for 6 months of bank statements with at least 60,000 Taka per person.',
      'Bangla documents need a notarised English translation.',
      'Hospitals in Bangkok have Bangla-speaking coordinators on request.',
    ],
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    code: 'IST',
    flag: 'tr',
    image: asset('/images/cities/turkey.webp'),
    flight: '8–10 hrs, one stop',
    visa: '5–10 working days',
    visaType: 'Medical visa',
    cities: ['Istanbul', 'Ankara', 'Antalya'],
    from: 4000,
    summary:
      'European-standard hospitals at Asian prices. Turkey is known for robotic surgery, oncology, IVF and transplant programmes, with many JCI-accredited groups.',
    strengths: ['Robotic surgery', 'Oncology', 'IVF', 'Bariatric surgery', 'Hair transplant'],
    goodToKnow: [
      'A medical invitation from the Turkish hospital is required before you apply.',
      'Most flights from Dhaka connect through Doha, Dubai or Istanbul.',
      'Plan a longer stay. Many treatments need 2–3 weeks in the country.',
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    code: 'KUL',
    flag: 'my',
    image: asset('/images/cities/malaysia.webp'),
    flight: '3.5–4 hrs direct',
    visa: '3–5 working days (eVISA)',
    visaType: 'eVISA for medical treatment',
    cities: ['Kuala Lumpur', 'Penang', 'Johor Bahru'],
    from: 5500,
    summary:
      'Government-regulated pricing, MSQH and JCI accreditation and halal food everywhere. A calm, well-organised option for cancer care, cardiology and fertility.',
    strengths: ['Cancer care', 'Cardiology', 'Fertility', 'Health screening', 'Neurology'],
    goodToKnow: [
      'Hospital fees are regulated by the Ministry of Health schedule.',
      'Hospitals can arrange a guarantee letter for your eVISA application.',
      'Halal food and prayer rooms are standard in every hospital.',
    ],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    code: 'SIN',
    flag: 'sg',
    image: asset('/images/cities/singapore.webp'),
    flight: '4 hrs direct',
    visa: '3–5 working days',
    visaType: 'Visit visa for medical treatment',
    cities: ['Singapore'],
    from: 12000,
    summary:
      'Asia’s premium medical hub for rare and complex cases: advanced cancer therapy, paediatric surgery, neurosurgery and second opinions from top specialists.',
    strengths: ['Complex oncology', 'Neurosurgery', 'Paediatric surgery', 'Proton therapy', 'Second opinions'],
    goodToKnow: [
      'The most expensive destination, so it is best kept for complex or rare cases.',
      'Visa applications go through an authorised local agent. We handle this for you.',
      'Hospitals are compact and central, so most patients stay within walking distance.',
    ],
  },
];

export const getDestination = (slug) => destinations.find((d) => d.slug === slug);
