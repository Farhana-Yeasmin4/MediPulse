import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  One row of cards that pages sideways with arrow buttons (and swipe on touch).
  How many cards show at once is set in CSS with --per-view, so it can change by breakpoint.
*/
export default function CardSlider({ label, className = '', children }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  // Re-check the edges whenever the row changes size (window resize, fonts loading).
  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const watch = new ResizeObserver(update);
    watch.observe(el);
    return () => watch.disconnect();
  }, [update]);

  // Move one full row: the next set of cards slides in.
  const move = (dir) => {
    const el = track.current;
    const card = el.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step * perView, behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <div className={`slider ${className}`.trim()} role="region" aria-label={label}>
      <div className="slider__track" ref={track} onScroll={update}>
        {children}
      </div>
      <button type="button" className="slider__arrow slider__arrow--prev" onClick={() => move(-1)} disabled={edges.start} aria-label={`Previous ${label.toLowerCase()}`}>
        <ChevronLeft aria-hidden="true" />
      </button>
      <button type="button" className="slider__arrow slider__arrow--next" onClick={() => move(1)} disabled={edges.end} aria-label={`More ${label.toLowerCase()}`}>
        <ChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}
