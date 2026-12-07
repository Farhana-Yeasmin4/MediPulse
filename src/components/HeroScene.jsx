import { useEffect, useState } from 'react';
import { asset } from '../asset';

/*
  Hero background: real photos that crossfade with a slow zoom, telling the
  patient's journey. Photos are from Pexels (free for commercial use, no
  attribution required). Replace them with MediPulse's own photos when available.
*/
const SLIDES = [
  { src: asset('/images/hero/consultation.jpg'), caption: 'Specialists review your reports and scans', position: '50% 30%' },
  { src: asset('/images/hero/surgery.jpg'), caption: 'Treatment at accredited hospitals', position: '50% 45%' },
  { src: asset('/images/hero/recovery.jpg'), caption: 'Care and support through recovery', position: '35% 50%' },
  { src: asset('/images/hero/follow-up.jpg'), caption: 'Follow-up checks once you are home', position: '60% 30%' },
];
const DURATION = 6500;

export default function HeroScene() {
  const [[index, prev], setSlide] = useState([0, -1]);
  const go = (i) => setSlide(([cur]) => (i === cur ? [cur, -1] : [i, cur]));
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const stopped = reduced;

  useEffect(() => {
    if (stopped) return undefined;
    const id = setTimeout(() => go((index + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(id);
  }, [index, stopped]);

  return (
    <div className="scene" style={{ '--slide-ms': `${DURATION}ms` }}>
      <div className="scene__slides" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt=""
            className={`scene__img${i === index ? ' is-active' : i === prev ? ' is-prev' : ''}`}
            style={{ objectPosition: s.position }}
            decoding="async"
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="scene__shade" />

      <div className="container scene__bar">
        <div className="scene__steps">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={`scene__step${i === index ? ' is-active' : ''}${i < index ? ' is-done' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
            >
              <span key={i === index ? `run-${index}` : 'idle'} />
            </button>
          ))}
        </div>
        <p className="scene__caption" aria-live="off">
          {SLIDES[index].caption}
        </p>
      </div>
    </div>
  );
}
