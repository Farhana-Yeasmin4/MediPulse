import { asset } from '../asset';
// Photos: Pexels and Unsplash (both free for commercial use, no attribution required). Replace with MediPulse's own photos when available.
export const specialties = [
  { slug: 'cardiology', name: 'Cardiology', blurb: 'Bypass, valve repair, angioplasty, pacemakers', image: asset('/images/specialties/cardiology.jpg') },
  { slug: 'oncology', name: 'Cancer care', blurb: 'Surgery, chemo, radiation, immunotherapy', image: asset('/images/specialties/oncology.jpg') },
  { slug: 'orthopedics', name: 'Orthopaedics', blurb: 'Knee and hip replacement, sports injuries', image: asset('/images/specialties/orthopedics.jpg'), position: '50% 40%' },
  { slug: 'neurology', name: 'Neurology', blurb: 'Brain tumours, epilepsy, stroke, Parkinson’s', image: asset('/images/specialties/neurology.jpg'), position: '50% 35%' },
  { slug: 'transplant', name: 'Transplants', blurb: 'Kidney, liver and bone marrow', image: asset('/images/specialties/transplant.jpg'), position: '50% 30%' },
  { slug: 'fertility', name: 'IVF & fertility', blurb: 'IVF, ICSI, egg freezing, male infertility', image: asset('/images/specialties/fertility.jpg') },
  { slug: 'spine', name: 'Spine surgery', blurb: 'Disc, fusion and minimally invasive spine', image: asset('/images/specialties/spine.jpg'), position: '50% 30%' },
  { slug: 'gastro', name: 'Gastro & liver', blurb: 'Endoscopy, liver disease, bariatric surgery', image: asset('/images/specialties/gastro.jpg') },
  { slug: 'nephrology', name: 'Kidney care', blurb: 'Dialysis, kidney stones, renal failure', image: asset('/images/specialties/nephrology.jpg') },
  { slug: 'pediatrics', name: 'Child health', blurb: 'Paediatric heart, neuro and cancer care', image: asset('/images/specialties/pediatrics.jpg'), position: '60% 40%' },
  { slug: 'ophthalmology', name: 'Eye care', blurb: 'Cataract, LASIK, retina, cornea', image: asset('/images/specialties/ophthalmology.jpg') },
  { slug: 'gynecology', name: 'Women’s health', blurb: 'Robotic gynae surgery, high-risk pregnancy', image: asset('/images/specialties/gynecology.jpg') },
  { slug: 'urology', name: 'Urology', blurb: 'Prostate, kidney stones, robotic urology' },
  { slug: 'cosmetic', name: 'Plastic surgery', blurb: 'Reconstructive and cosmetic surgery' },
  { slug: 'dental', name: 'Dental care', blurb: 'Implants, crowns, veneers and dentures' },
];

export const specialtyName = (slug) => specialties.find((s) => s.slug === slug)?.name ?? slug;

// Wide (1600px) version of the specialty photo for page banners; null when a specialty has no photo.
export const specialtyBanner = (slug) => {
  const s = specialties.find((x) => x.slug === slug);
  return s?.image ? { src: asset(`/images/specialties/wide/${slug}.webp`), position: s.position } : null;
};
