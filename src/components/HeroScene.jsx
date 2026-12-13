import { useEffect, useRef, useState } from 'react';
import { asset } from '../asset';

/*
  Hero background: two muted videos that play one after the other and crossfade,
  then start again. Videos are from Pexels (free for commercial use).
  The progress bars follow each video's real length.
  Only the first video loads with the page; the next one starts loading once the
  first can play, so a phone on mobile data isn't downloading both at once.
*/
const SLIDES = [
  { src: asset('/videos/hero-1.mp4'), poster: asset('/images/hero-1-poster.jpg'), caption: 'Specialists who take time to explain your care', position: '50% 40%', speed: 1.05 },
  { src: asset('/videos/hero-2.mp4'), poster: asset('/images/hero-2-poster.jpg'), caption: 'Support at every step, from ambulance to hospital bed', position: '50% 50%', speed: 1.4 },
];
const FALLBACK_MS = 8000;
// Each slide's speed: a little faster than recorded so the scenes don't drag.

export default function HeroScene() {
  const [[index, prev], setSlide] = useState([0, -1]);
  const [durations, setDurations] = useState({});
  const [reduced, setReduced] = useState(false);
  const [warm, setWarm] = useState(false); // first video ready: start loading the rest
  const videos = useRef([]);

  const go = (i) => setSlide(([cur]) => (i === cur ? [cur, -1] : [i, cur]));
  const next = () => go((index + 1) % SLIDES.length);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Play the active video from the start; pause the others.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index && !reduced) {
        v.currentTime = 0;
        v.playbackRate = SLIDES[i].speed;
        v.play().catch(() => {});
      } else if (i !== prev) {
        v.pause();
      }
    });
    // Let the outgoing video keep playing through the crossfade, then stop it.
    const v = videos.current[prev];
    if (!v) return undefined;
    const id = setTimeout(() => v.pause(), 1600);
    return () => clearTimeout(id);
  }, [index, prev, reduced]);

  useEffect(() => {
    if (!warm) return;
    videos.current.forEach((v) => {
      if (v && v.readyState === 0) v.load();
    });
  }, [warm]);

  const ms = durations[index] ?? FALLBACK_MS;

  return (
    <div className="scene" style={{ '--slide-ms': `${ms}ms` }}>
      <div className="scene__slides" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <video
            key={s.src}
            ref={(el) => (videos.current[i] = el)}
            className={`scene__video${i === index ? ' is-active' : i === prev ? ' is-prev' : ''}`}
            style={{ objectPosition: s.position }}
            src={s.src}
            muted
            playsInline
            poster={s.poster}
            preload={i === 0 || warm ? 'auto' : 'none'}
            onCanPlayThrough={() => i === 0 && setWarm(true)}
            tabIndex={-1}
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = s.speed;
              const d = e.currentTarget.duration;
              if (Number.isFinite(d)) setDurations((cur) => ({ ...cur, [i]: (d * 1000) / s.speed }));
            }}
            onEnded={() => i === index && next()}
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
              className={`scene__step${i === index ? ' is-active' : ''}${i < index ? ' is-done' : ''}${reduced ? ' is-still' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show video ${i + 1}: ${s.caption}`}
            >
              <span key={i === index ? `run-${index}-${ms}` : 'idle'} />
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
