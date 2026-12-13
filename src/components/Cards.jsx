import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { getDestination } from '../data/destinations';
import { specialtyName } from '../data/specialties';
import { Flag, initials } from './ui';

export function HospitalCard({ h }) {
  const dest = getDestination(h.country);
  return (
    <Link to={`/hospitals/${h.slug}`} className="hcard">
      <div className="hcard__img">
        {h.image ? <img src={h.image} alt="" loading="lazy" style={h.imagePosition ? { objectPosition: h.imagePosition } : undefined} /> : <div className="hcard__placeholder">{initials(h.name)}</div>}
        <div className="hcard__badges">
          {h.accreditation.map((a) => (
            <span className="badge" key={a}>
              {a}
            </span>
          ))}
        </div>
      </div>
      <div className="hcard__body">
        <h3>{h.name}</h3>
        <span className="hcard__loc">
          <MapPin aria-hidden="true" /> {h.city}, {dest?.name}
        </span>
        <div className="hcard__facts">
          <span>
            <strong>{h.beds.toLocaleString()}</strong>beds
          </span>
          <span>
            <strong>{h.established}</strong>established
          </span>
          <span>
            <strong>{h.specialties.length}</strong>specialties
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Avatar({ name, size }) {
  return (
    <span className={`avatar${size === 'lg' ? ' avatar--lg' : ''}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function DoctorCard({ d }) {
  const dest = getDestination(d.country.toLowerCase());
  return (
    <Link to={`/doctors/${d.slug}`} className="dcard">
      <div className="dcard__head">
        <Avatar name={d.name} />
        <div>
          <h3>{d.name}</h3>
          {d.position && <p className="dcard__pos">{d.position}</p>}
        </div>
      </div>
      <div className="dcard__meta">
        <span className="tag">{specialtyName(d.specialty)}</span>
        <span className="tag tag--gold">
          {dest && <Flag code={dest.flag} />} {d.country}
        </span>
      </div>
      <div className="dcard__foot">
        <span className="muted">Experience</span>
        <strong>{d.experience} yrs</strong>
      </div>
    </Link>
  );
}
