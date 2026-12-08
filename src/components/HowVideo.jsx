import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { asset } from '../asset';

// Explainer of the 8 steps. Starts only when the visitor presses play (it has sound).
export default function HowVideo() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    ref.current?.play();
  };

  return (
    <figure className={`how-video${started ? ' is-started' : ''}`}>
      <video
        ref={ref}
        src={asset('/videos/how-it-works.mp4')}
        poster={asset('/images/how-it-works-poster.jpg')}
        controls={started}
        playsInline
        preload="none"
        onPlay={() => setStarted(true)}
      />

      {!started && (
        <button type="button" className="how-video__play" onClick={start}>
          <span className="how-video__icon">
            <Play aria-hidden="true" />
          </span>
          <span>
            Watch how it works
            <small>1 min 45 s, with sound</small>
          </span>
        </button>
      )}
    </figure>
  );
}
