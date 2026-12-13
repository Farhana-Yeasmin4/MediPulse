import { asset } from '../asset';
// SAMPLE PARTNER LIST — replace with MediPulse's signed partner hospitals before launch.
// Facts are approximate public figures and must be verified with each hospital.
export const hospitals = [
  {
    slug: 'prince-court-medical-centre',
    name: 'Prince Court Medical Centre',
    city: 'Kuala Lumpur',
    country: 'malaysia',
    image: asset('/images/hospitals/prince-court.webp'),
    established: 2007,
    beds: 277,
    accreditation: ['JCI', 'MSQH'],
    specialties: ['oncology', 'cardiology', 'neurology', 'orthopedics', 'nephrology', 'urology', 'gastro', 'gynecology'],
    highlights: [
      'One-stop cancer centre',
      'More than 200 specialist consultants',
      'Patients from over 140 countries',
      'Medical Tourism Hospital of the Year 2026',
    ],
    about:
      'A private multidisciplinary hospital in central Kuala Lumpur and part of IHH Healthcare. Known for personalised care, a one-stop cancer centre, modern operating theatres and a dedicated international patient service.',
  },
  {
    slug: 'indraprastha-apollo-delhi',
    name: 'Indraprastha Apollo Hospital',
    city: 'New Delhi',
    country: 'india',
    image: asset('/images/hospitals/apollo-delhi.webp'),
    established: 1996,
    beds: 710,
    accreditation: ['JCI', 'NABH'],
    specialties: ['transplant', 'cardiology', 'oncology', 'orthopedics', 'neurology', 'nephrology', 'pediatrics'],
    highlights: ['One of the world’s busiest solid-organ transplant programmes', 'Robotic surgery', 'Dedicated Bangladesh patient desk'],
    about:
      'Apollo’s flagship hospital in Delhi, known for kidney and liver transplants, cardiac sciences, cancer care and joint replacement, with a large international patient department.',
  },
  {
    slug: 'medanta-gurugram',
    name: 'Medanta – The Medicity',
    city: 'Gurugram (Delhi NCR)',
    country: 'india',
    image: asset('/images/hospitals/medanta.webp'),
    imagePosition: '50% 100%', // keep the Medanta sign in view
    established: 2009,
    beds: 1250,
    accreditation: ['JCI', 'NABH'],
    specialties: ['cardiology', 'transplant', 'oncology', 'neurology', 'orthopedics', 'gastro', 'urology'],
    highlights: ['Over 1,250 beds across 20+ specialties', 'Large liver transplant programme', 'Robotic cardiac surgery'],
    about:
      'A large multi-super-speciality institute near Delhi airport, known for liver transplantation, cardiac surgery and neurosciences.',
  },
  {
    slug: 'fortis-memorial-gurugram',
    name: 'Fortis Memorial Research Institute',
    city: 'Gurugram (Delhi NCR)',
    country: 'india',
    image: asset('/images/hospitals/fortis.webp'),
    established: 2001,
    beds: 1000,
    accreditation: ['JCI', 'NABH'],
    specialties: ['oncology', 'transplant', 'cardiology', 'neurology', 'orthopedics', 'fertility', 'pediatrics'],
    highlights: ['Bone marrow transplant unit', 'Robotic and minimally invasive surgery', 'International patient lounge'],
    about:
      'Fortis Healthcare’s flagship quaternary-care hospital, with strong programmes in haemato-oncology, bone marrow transplant, neurosciences and robotic surgery.',
  },
  {
    slug: 'narayana-health-city',
    name: 'Narayana Health City',
    city: 'Bengaluru',
    country: 'india',
    image: asset('/images/hospitals/narayana.webp'),
    established: 2001,
    beds: 3000,
    accreditation: ['JCI', 'NABH'],
    specialties: ['cardiology', 'pediatrics', 'oncology', 'transplant', 'nephrology', 'neurology'],
    highlights: ['One of the largest paediatric cardiac programmes in the world', 'Known for affordable cardiac surgery', 'Mazumdar Shaw cancer centre'],
    about:
      'A large healthcare campus in Bengaluru, famous for paediatric and adult heart surgery at some of the lowest costs in the world.',
  },
  {
    slug: 'kokilaben-mumbai',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    city: 'Mumbai',
    country: 'india',
    image: asset('/images/hospitals/kokilaben.webp'),
    imagePosition: '50% 30%', // keep the hospital name on the building in view
    established: 2009,
    beds: 750,
    accreditation: ['JCI', 'NABH'],
    specialties: ['oncology', 'neurology', 'orthopedics', 'transplant', 'cardiology', 'spine'],
    highlights: ['Full-time specialist system', 'Robotic surgery centre', 'Advanced radiation oncology'],
    about:
      'A tertiary-care hospital in Mumbai where specialists work full-time on site, with strong cancer, neuro and robotic surgery programmes.',
  },
  {
    slug: 'bumrungrad-bangkok',
    name: 'Bumrungrad International Hospital',
    city: 'Bangkok',
    country: 'thailand',
    image: asset('/images/hospitals/bumrungrad.webp'),
    established: 1980,
    beds: 580,
    accreditation: ['JCI'],
    specialties: ['cardiology', 'oncology', 'orthopedics', 'neurology', 'gastro', 'urology', 'spine'],
    highlights: ['Treats over 1 million patients a year', 'Interpreters for 30+ languages', 'Same-week specialist appointments'],
    about:
      'One of Asia’s best-known private hospitals, in central Bangkok, built around international patients, with a large check-up centre and quick access to specialists.',
  },
  {
    slug: 'bangkok-hospital',
    name: 'Bangkok Hospital Headquarters',
    city: 'Bangkok',
    country: 'thailand',
    image: asset('/images/hospitals/bangkok-hospital.webp'),
    established: 1972,
    beds: 450,
    accreditation: ['JCI'],
    specialties: ['cardiology', 'neurology', 'oncology', 'orthopedics', 'spine'],
    highlights: ['Dedicated heart and brain hospitals on one campus', 'Air ambulance network across Asia', 'Wellness and check-up centre'],
    about:
      'Flagship of the Bangkok Dusit Medical Services group, with specialist heart, cancer and brain hospitals on one campus.',
  },
  {
    slug: 'samitivej-sukhumvit',
    name: 'Samitivej Sukhumvit Hospital',
    city: 'Bangkok',
    country: 'thailand',
    image: asset('/images/hospitals/samitivej.webp'),
    established: 1979,
    beds: 275,
    accreditation: ['JCI'],
    specialties: ['pediatrics', 'fertility', 'gynecology', 'orthopedics', 'gastro'],
    highlights: ['Specialist children’s hospital', 'Fertility and IVF centre', 'Sports medicine clinic'],
    about:
      'A family-focused private hospital in Bangkok, especially strong in paediatrics, women’s health and fertility.',
  },
  {
    slug: 'acibadem-altunizade',
    name: 'Acıbadem Altunizade Hospital',
    city: 'Istanbul',
    country: 'turkey',
    image: asset('/images/hospitals/acibadem.webp'),
    established: 2008,
    beds: 300,
    accreditation: ['JCI'],
    specialties: ['oncology', 'transplant', 'neurology', 'cardiology', 'fertility', 'cosmetic'],
    highlights: ['Robotic surgery and proton-ready oncology', 'Organ transplant centre', 'International patient centre with interpreters'],
    about:
      'Part of the Acıbadem group, one of Europe’s largest private hospital networks. Known for oncology, transplantation and robotic surgery.',
  },
  {
    slug: 'memorial-sisli',
    name: 'Memorial Şişli Hospital',
    city: 'Istanbul',
    country: 'turkey',
    image: asset('/images/hospitals/memorial-sisli.webp'),
    established: 2000,
    beds: 200,
    accreditation: ['JCI'],
    specialties: ['fertility', 'transplant', 'cardiology', 'oncology', 'gastro'],
    highlights: ['Large IVF and genetics centre', 'Liver and kidney transplant programme', 'Bariatric surgery'],
    about:
      'A flagship of Memorial Healthcare Group, with strong IVF, organ transplant and cardiovascular programmes.',
  },
  {
    slug: 'sunway-medical-centre',
    name: 'Sunway Medical Centre',
    city: 'Kuala Lumpur (Subang Jaya)',
    country: 'malaysia',
    image: asset('/images/hospitals/sunway.webp'),
    established: 1999,
    beds: 800,
    accreditation: ['JCI', 'MSQH'],
    specialties: ['oncology', 'cardiology', 'fertility', 'orthopedics', 'neurology'],
    highlights: ['Comprehensive cancer centre', 'Fertility centre', 'Integrated township with hotels next door'],
    about:
      'A private teaching hospital in the Sunway integrated township near Kuala Lumpur, with hotels, malls and transport on the same site.',
  },
  {
    slug: 'mount-elizabeth-singapore',
    name: 'Mount Elizabeth Hospital',
    city: 'Singapore',
    country: 'singapore',
    image: asset('/images/hospitals/mount-elizabeth.webp'),
    established: 1979,
    beds: 345,
    accreditation: ['JCI'],
    specialties: ['cardiology', 'oncology', 'neurology', 'orthopedics', 'pediatrics'],
    highlights: ['First private heart surgery centre in the region', 'Complex neurosurgery', 'Second-opinion clinics'],
    about:
      'One of Singapore’s best-known private hospitals in the Orchard Road area, chosen for complex cardiac, neuro and cancer cases.',
  },
];

export const getHospital = (slug) => hospitals.find((h) => h.slug === slug);

// Official logos, downloaded from each hospital's website or Wikimedia. Confirm logo-use permission with each partner.
// Memorial Şişli and Mount Elizabeth have none yet; the header shows their name as text instead.
const LOGOS = {
  'prince-court-medical-centre': 'webp',
  'indraprastha-apollo-delhi': 'svg',
  'medanta-gurugram': 'svg',
  'fortis-memorial-gurugram': 'svg',
  'narayana-health-city': 'svg',
  'kokilaben-mumbai': 'svg',
  'bumrungrad-bangkok': 'svg',
  'bangkok-hospital': 'svg',
  'samitivej-sukhumvit': 'svg',
  'acibadem-altunizade': 'svg',
  'sunway-medical-centre': 'svg',
};
export const hospitalLogo = (slug) => (LOGOS[slug] ? asset(`/images/hospitals/logos/${slug}.${LOGOS[slug]}`) : null);
