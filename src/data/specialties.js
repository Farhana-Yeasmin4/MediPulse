export const specialties = [
  { slug: 'cardiology', name: 'Cardiology', blurb: 'Bypass, valve repair, angioplasty, pacemakers' },
  { slug: 'oncology', name: 'Cancer care', blurb: 'Surgery, chemo, radiation, immunotherapy' },
  { slug: 'orthopedics', name: 'Orthopaedics', blurb: 'Knee and hip replacement, sports injuries' },
  { slug: 'neurology', name: 'Neurology', blurb: 'Brain tumours, epilepsy, stroke, Parkinson’s' },
  { slug: 'transplant', name: 'Transplants', blurb: 'Kidney, liver and bone marrow' },
  { slug: 'fertility', name: 'IVF & fertility', blurb: 'IVF, ICSI, egg freezing, male infertility' },
  { slug: 'spine', name: 'Spine surgery', blurb: 'Disc, fusion and minimally invasive spine' },
  { slug: 'gastro', name: 'Gastro & liver', blurb: 'Endoscopy, liver disease, bariatric surgery' },
  { slug: 'nephrology', name: 'Kidney care', blurb: 'Dialysis, kidney stones, renal failure' },
  { slug: 'pediatrics', name: 'Child health', blurb: 'Paediatric heart, neuro and cancer care' },
  { slug: 'ophthalmology', name: 'Eye care', blurb: 'Cataract, LASIK, retina, cornea' },
  { slug: 'gynecology', name: 'Women’s health', blurb: 'Robotic gynae surgery, high-risk pregnancy' },
  { slug: 'urology', name: 'Urology', blurb: 'Prostate, kidney stones, robotic urology' },
  { slug: 'cosmetic', name: 'Plastic surgery', blurb: 'Reconstructive and cosmetic surgery' },
];

export const specialtyName = (slug) => specialties.find((s) => s.slug === slug)?.name ?? slug;
