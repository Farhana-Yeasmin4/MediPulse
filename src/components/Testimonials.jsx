import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Play, Star, Stethoscope, X } from 'lucide-react';
import { initials } from './ui';
import { testimonials } from '../data/content';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';

function Rating({ value, label }) {
  return (
    <div className="story__stars" role="img" aria-label={`${label}: ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden="true" className={i <= value ? 'is-on' : ''} />
      ))}
    </div>
  );
}

function VideoModal({ id, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="story-video">
        <button className="modal__close" onClick={onClose} aria-label="Close video">
          <X size={18} />
        </button>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

function Story({ t, onPlay }) {
  const hospital = hospitals.find((h) => h.slug === t.hospital);
  const doctor = doctors.find((d) => d.slug === t.doctor);

  return (
    <article className="story">
      <header className="story__head">
        <div className="story__photo">
          {t.photo ? <img src={t.photo} alt="" /> : <span aria-hidden="true">{initials(t.name)}</span>}
          {t.video && (
            <button type="button" className="story__play" onClick={() => onPlay(t)} aria-label={`Watch ${t.name}’s story`}>
              <Play aria-hidden="true" />
            </button>
          )}
        </div>
        <div>
          <h3>{t.name}</h3>
          <p className="story__from">{t.from}</p>
          <p className="story__treatment">{t.treatment}</p>
        </div>
      </header>

      {t.quote && <blockquote className="story__quote">“{t.quote}”</blockquote>}

      <div className="story__ratings">
        {hospital && (
          <div>
            <span className="story__chip">
              <Building2 aria-hidden="true" /> Hospital
            </span>
            <Rating value={t.hospitalRating} label="Hospital rating" />
            <Link to={`/hospitals/${hospital.slug}`}>{hospital.name}</Link>
          </div>
        )}
        {doctor && (
          <div>
            <span className="story__chip">
              <Stethoscope aria-hidden="true" /> Doctor
            </span>
            <Rating value={t.doctorRating} label="Doctor rating" />
            <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Testimonials() {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [video, setVideo] = useState(null);
  const closeVideo = useCallback(() => setVideo(null), []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (dir) => {
    const el = track.current;
    const card = el.querySelector('.story');
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <>
      <div className="stories__head">
        <h2>
          Trusted by patients and families
          <span>1,000+ patients guided to treatment abroad</span>
        </h2>
      </div>
      <div className="stories__nav">
        <button type="button" className="stories__arrow" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous stories">
          <ArrowLeft aria-hidden="true" />
        </button>
        <button type="button" className="stories__arrow" onClick={() => move(1)} disabled={edges.end} aria-label="Next stories">
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="stories__track" ref={track} onScroll={update}>
        {testimonials.map((t) => (
          <Story key={t.name} t={t} onPlay={setVideo} />
        ))}
      </div>
      {video && <VideoModal id={video.video} title={`${video.name}’s story`} onClose={closeVideo} />}
    </>
  );
}
