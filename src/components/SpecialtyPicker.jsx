import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ChevronRight, Stethoscope, X } from 'lucide-react';
import { Flag } from './ui';
import { destinations } from '../data/destinations';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';

/*
  Popup opened from a specialty on the home page: pick a country, then go to
  the doctors or hospitals in that country who treat this specialty.
  Doctors store the country by name; hospitals by destination slug.
*/
export default function SpecialtyPicker({ specialty, onClose }) {
  const navigate = useNavigate();
  const [country, setCountry] = useState(destinations[0].slug);
  const panelRef = useRef(null);
  const dest = destinations.find((d) => d.slug === country);

  const doctorCount = doctors.filter((d) => d.specialty === specialty.slug && d.country === dest.name).length;
  const hospitalCount = hospitals.filter((h) => h.specialties.includes(specialty.slug) && h.country === country).length;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('.picker__country.is-active')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const go = (path) => {
    onClose();
    navigate(path);
  };

  const label = specialty.name;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="picker-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel picker" ref={panelRef}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <div className="picker__top">
          <h2 id="picker-title">{label}</h2>
          <p id="picker-country-label">Choose a country</p>
          <div className="picker__countries" role="radiogroup" aria-labelledby="picker-country-label">
            {destinations.map((d) => (
              <button
                key={d.slug}
                type="button"
                role="radio"
                aria-checked={d.slug === country}
                className={`picker__country${d.slug === country ? ' is-active' : ''}`}
                onClick={() => setCountry(d.slug)}
              >
                <Flag code={d.flag} />
                {d.name}
              </button>
            ))}
          </div>
        </div>
        <div className="picker__links">
          <button type="button" className="picker__link" onClick={() => go(`/doctors?specialty=${specialty.slug}&country=${encodeURIComponent(dest.name)}`)}>
            <Stethoscope aria-hidden="true" />
            <span>
              <strong>Top {label} doctors in {dest.name}</strong>
              <small>{doctorCount ? `${doctorCount} ${doctorCount === 1 ? 'doctor' : 'doctors'} listed` : 'Ask us and we will find one'}</small>
            </span>
            <ChevronRight aria-hidden="true" />
          </button>
          <button type="button" className="picker__link" onClick={() => go(`/hospitals?specialty=${specialty.slug}&country=${country}`)}>
            <Building2 aria-hidden="true" />
            <span>
              <strong>Top {label} hospitals in {dest.name}</strong>
              <small>{hospitalCount ? `${hospitalCount} ${hospitalCount === 1 ? 'hospital' : 'hospitals'} listed` : 'Ask us and we will find one'}</small>
            </span>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
