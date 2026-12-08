export const journey = [
  { title: 'Send your reports', text: 'Share your reports on WhatsApp, by email or through our form. A coordinator reviews your case the same day.' },
  { title: 'Get opinions and quotes', text: 'We send your case to 2–4 suitable hospitals and get back treatment plans and cost estimates within 48 hours.' },
  { title: 'Choose with confidence', text: 'We explain each option side by side, set up a video call with the doctor if you want one, and you decide.' },
  { title: 'Visa, tickets and stay', text: 'We get the hospital’s visa invitation letter, prepare your visa file and book flights and accommodation near the hospital.' },
  { title: 'Airport pickup', text: 'Our team meets you on arrival, with a wheelchair or ambulance if needed, and takes you to your stay.' },
  { title: 'Treatment with support', text: 'A coordinator handles admission, billing and interpreters, and sends your family daily updates on WhatsApp.' },
  { title: 'Discharge and recovery', text: 'We arrange follow-up checks, your discharge summary and medicines for the journey home.' },
  { title: 'Home, and still in touch', text: 'Airport drop-off, then online follow-ups with your doctor and reminders for check-ups from Dhaka.' },
];

export const services = [
  { icon: 'Stethoscope', title: 'Free consultation', text: 'A medical coordinator reads your reports and suggests the right specialists.' },
  { icon: 'FileText', title: 'Treatment plan and cost estimate', text: 'Written plans and quotes from several hospitals, compared for you.' },
  { icon: 'Video', title: 'Online doctor consultation', text: 'Video call with the treating doctor before you travel.' },
  { icon: 'BadgeCheck', title: 'Medical visa processing', text: 'Invitation letter, document check and submission for patient and attendants.' },
  { icon: 'Plane', title: 'Air tickets', text: 'Patient-friendly flights with wheelchair and extra baggage requests.' },
  { icon: 'CarFront', title: 'Airport pickup and transfers', text: 'Meet and greet on arrival and rides to every appointment.' },
  { icon: 'BedDouble', title: 'Accommodation', text: 'Hotels and serviced apartments within walking distance of the hospital.' },
  { icon: 'Languages', title: 'Interpreters', text: 'Bangla-speaking coordinators and medical interpreters at the hospital.' },
  { icon: 'HeartPulse', title: 'Health check-up packages', text: 'Full-body screening abroad, finished in a day or two.' },
  { icon: 'Ambulance', title: 'Air ambulance', text: 'ICU air ambulance or stretcher seats on regular flights for critical patients.' },
];

export const checkups = [
  {
    name: 'Essential health check',
    for: 'Adults under 40',
    tests: 42,
    duration: 'Half day',
    prices: { india: 150, thailand: 420, malaysia: 320 },
    items: ['Complete blood count', 'Blood sugar and HbA1c', 'Lipid profile', 'Liver and kidney function', 'Thyroid (TSH)', 'Chest X-ray', 'ECG', 'Doctor consultation'],
  },
  {
    name: 'Executive health check',
    for: 'Adults 40 and over',
    tests: 68,
    duration: '1 day',
    prices: { india: 320, thailand: 850, malaysia: 650 },
    items: ['Everything in Essential', 'Ultrasound abdomen', 'Treadmill stress test', 'Echocardiogram', 'Vitamin D and B12', 'Tumour markers', 'Eye and dental check', 'Specialist review'],
    featured: true,
  },
  {
    name: 'Heart check',
    for: 'Family history or chest pain',
    tests: 35,
    duration: '1 day',
    prices: { india: 280, thailand: 900, malaysia: 700 },
    items: ['Cardiologist consultation', 'Echocardiogram', 'Treadmill stress test', 'CT calcium score', 'Lipid profile and hs-CRP', 'ECG'],
  },
  {
    name: 'Women’s health check',
    for: 'Women of all ages',
    tests: 50,
    duration: '1 day',
    prices: { india: 260, thailand: 780, malaysia: 600 },
    items: ['Gynaecologist consultation', 'Pap smear and HPV test', 'Mammogram or breast ultrasound', 'Pelvic ultrasound', 'Bone density scan', 'Thyroid and hormones'],
  },
  {
    name: 'Senior health check',
    for: 'Adults 60 and over',
    tests: 75,
    duration: '1–2 days',
    prices: { india: 380, thailand: 1100, malaysia: 820 },
    items: ['Everything in Executive', 'Bone density scan', 'Memory screening', 'Hearing test', 'Kidney and prostate check', 'Physiotherapy assessment'],
  },
];

export const faqs = [
  { q: 'How much does MediPulse charge for its services?', a: 'Your first consultation is free. A coordinator reviews your reports and explains your options. Your coordinator will explain any service charges, and every hospital, flight, visa and hotel cost, before you decide.' },
  { q: 'How quickly will I get a treatment plan?', a: 'A coordinator replies the same day. Written treatment plans and cost estimates from hospitals usually arrive within 48 hours once we have your complete reports.' },
  { q: 'Which reports should I send?', a: 'Send your latest doctor’s notes, scans (MRI, CT, X-ray), blood reports, biopsy or pathology reports and a list of current medicines. Photos taken on a phone are fine to start with.' },
  { q: 'Can family members travel with the patient?', a: 'Yes. Most countries allow one or two attendants on a medical attendant visa. We prepare their visa files together with the patient’s.' },
  { q: 'How do I pay the hospital?', a: 'You pay the hospital directly, at the hospital’s own rates, usually with a deposit on admission. We help with currency exchange and with insurance and billing questions.' },
  { q: 'What happens after I return to Bangladesh?', a: 'We set up online follow-ups with your treating doctor, help you reorder medicines and remind you about scheduled check-ups.' },
  { q: 'Is my medical information kept private?', a: 'Your reports are shared only with the hospitals you approve, and only for your treatment.' },
];

export const testimonials = [
  // SAMPLE — replace with real patient stories (with written consent) before launch.
  // The hospital/doctor pairings and ratings below are placeholders, not real reviews.
  // hospital: slug in hospitals.js, doctor: slug in doctors.js, ratings out of 5.
  // video (optional): a YouTube video ID; when set, the photo shows a play button that opens the video.
  {
    name: 'Rahima Akter',
    from: 'Chattogram, Bangladesh',
    treatment: 'Knee replacement',
    hospital: 'indraprastha-apollo-delhi',
    hospitalRating: 4,
    doctor: 'dr-atul-mishra',
    doctorRating: 5,
    quote: 'They sent three hospital options with prices on WhatsApp within two days. Everything else, from the visa to the hotel, was ready.',
  },
  {
    name: 'Mahfuzur Rahman',
    from: 'Dhaka, Bangladesh',
    treatment: 'Bypass surgery',
    hospital: 'narayana-health-city',
    hospitalRating: 5,
    doctor: 'dr-ravi-shankar-shetty-k',
    doctorRating: 5,
    quote: 'Our coordinator spoke Bangla, met us at the airport and was at the hospital every morning. My wife at home got updates every evening.',
  },
  {
    name: 'Farjana Islam',
    from: 'Sylhet, Bangladesh',
    treatment: 'IVF',
    hospital: 'bumrungrad-bangkok',
    hospitalRating: 4,
    doctor: 'dr-ajcharaporn-ittiarwachchakul',
    doctorRating: 5,
    quote: 'I was nervous about Thailand’s visa papers. Their document check meant my file was accepted first time.',
  },
  {
    name: 'Abdul Karim',
    from: 'Rajshahi, Bangladesh',
    treatment: 'Liver transplant',
    hospital: 'medanta-gurugram',
    hospitalRating: 5,
    doctor: 'dr-vivek-vij',
    doctorRating: 5,
    quote: 'The donor paperwork scared us most. MediPulse prepared every file with us and the ministry approval came in under three weeks.',
  },
  {
    name: 'Shirin Sultana',
    from: 'Khulna, Bangladesh',
    treatment: 'Spine surgery',
    hospital: 'kokilaben-mumbai',
    hospitalRating: 4,
    doctor: 'dr-abhay-nene',
    doctorRating: 4,
    quote: 'They shared my MRI with two surgeons before we travelled, so I knew the plan and the cost before I left Khulna.',
  },
];

export const posts = [
  {
    slug: 'india-medical-visa-from-bangladesh',
    title: 'Applying for an Indian medical visa from Bangladesh: a step-by-step guide',
    excerpt: 'What the hospital invitation letter must say, how many attendants can travel and the documents most often missing from applications.',
    minutes: 6,
    date: '2026-11-18',
    tag: 'Visa',
    body: [
      'Most Bangladeshi patients heading to India travel on a medical (MV) visa, with up to two family members on medical attendant (MX) visas. Applications go through the Indian Visa Application Centre (IVAC) and usually take 3–5 working days.',
      'The single most important document is the appointment letter from the Indian hospital. It must name the patient and each attendant, give their passport numbers, and state the doctor and the date of the appointment. We request this letter on your behalf as soon as a hospital accepts your case.',
      'The most common reasons for delay are an expired utility bill, a bank endorsement older than three months, or a missing proof of profession. Use our India checklist to tick off each item before your appointment at IVAC.',
      'Organ transplant cases need extra clearance from the Law Ministry and the Ministry of Foreign Affairs. Allow at least two to three weeks for this. Our team prepares the file with you.',
    ],
  },
  {
    slug: 'knee-replacement-cost-abroad',
    title: 'How much does a knee replacement cost in India, Thailand and Turkey?',
    excerpt: 'A plain comparison of hospital bills, how long you need to stay, and the costs people forget, like physiotherapy and an attendant’s hotel.',
    minutes: 5,
    date: '2026-11-04',
    tag: 'Costs',
    body: [
      'A single knee replacement starts around US$4,500 in India, US$8,500 in Turkey and US$13,000 in Thailand. The hospital bill usually covers the surgeon, anaesthesia, a standard implant and about five nights in hospital.',
      'Plan for about three weeks abroad in total, because surgeons want to check the wound and your walking before you fly. Budget for accommodation, meals, local transport and physiotherapy after discharge.',
      'Implant choice changes the price most. Ask for quotes that name the implant brand and model so you can compare like with like. We put every quote in the same format for exactly this reason.',
    ],
  },
  {
    slug: 'choosing-a-hospital-abroad',
    title: 'Five questions to ask before choosing a hospital abroad',
    excerpt: 'Accreditation, the surgeon’s case numbers and what is really included in the quote. Here is how to compare hospitals fairly.',
    minutes: 4,
    date: '2026-10-21',
    tag: 'Planning',
    body: [
      'Check accreditation first. JCI is the international standard; NABH (India), MSQH (Malaysia) and HA (Thailand) are respected national ones.',
      'Ask how many of your procedure the surgeon performs each year, and their complication rates. Experienced teams share these numbers readily.',
      'Ask what the quote excludes: implants, ICU days, blood products and post-discharge medicines are the usual extras.',
      'Ask who will be your contact during and after treatment, and how follow-up works once you are back in Bangladesh.',
      'Finally, ask how quickly the hospital can admit you. For cancer and cardiac cases, timing matters as much as price.',
    ],
  },
  {
    slug: 'packing-list-for-medical-travel',
    title: 'What to pack for treatment abroad',
    excerpt: 'Reports, medicines, documents for the hospital desk and the small things that make a long hospital stay easier.',
    minutes: 3,
    date: '2026-10-02',
    tag: 'Travel',
    body: [
      'Carry every original report and scan disc in your hand luggage, plus copies on your phone. Hospitals will ask for them at admission.',
      'Bring at least two weeks of current medicines with their prescriptions, in original packaging.',
      'Keep passports, visa printouts, the hospital invitation letter and some US dollars together in one folder.',
      'Comfortable loose clothes, slip-on shoes, a phone charger with an adapter and a few familiar snacks make a hospital stay noticeably easier.',
    ],
  },
  {
    slug: 'travelling-with-an-attendant',
    title: 'Travelling as an attendant: what family members should know',
    excerpt: 'Visa rules for attendants, where to stay, and how to look after yourself while caring for a patient abroad.',
    minutes: 4,
    date: '2026-09-15',
    tag: 'Family',
    body: [
      'Attendants travel on their own visa linked to the patient’s, so their names must appear on the hospital’s invitation letter.',
      'Most hospitals allow one attendant to stay in the patient’s room. A second attendant usually stays at a nearby hotel or serviced apartment, which we can book.',
      'Long stays are tiring. Share the shifts if two of you travel, and use your coordinator for paperwork so you can focus on the patient.',
    ],
  },
  {
    slug: 'follow-up-care-after-returning-home',
    title: 'Follow-up care after you return home',
    excerpt: 'How online check-ups with your treating doctor work, and how to involve your local doctor in Bangladesh.',
    minutes: 3,
    date: '2026-08-30',
    tag: 'Recovery',
    body: [
      'Before discharge, make sure you have a detailed discharge summary, medicine plan and the dates of your next checks.',
      'Most treating doctors are happy to review new reports over a video call. We schedule these calls and share your reports in advance.',
      'Give a copy of your discharge summary to your local doctor in Bangladesh so they can manage day-to-day care and spot problems early.',
    ],
  },
];
