import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/*
  A select replacement whose list always opens below the field (native selects
  let the browser decide and often open upwards). Keyboard: arrows, Home/End,
  Enter/Space to choose, Escape to close, type a letter to jump.
  Submits through a hidden input, so FormData works like with a <select>.
*/
export default function Dropdown({ id, name, options, value, defaultValue = '', onChange }) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const listId = useId();

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === current));
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => {
    // Scroll inside the list only (scrollIntoView would also scroll the page).
    const ul = list.current;
    const li = ul?.children[active];
    if (!open || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight;
  }, [open, active]);

  function choose(i) {
    const v = options[i].value;
    if (value === undefined) setInner(v);
    onChange?.(v);
    setOpen(false);
  }

  function openList() {
    setActive(selectedIndex);
    setOpen(true);
  }

  function onKeyDown(e) {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const move = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }[e.key];
    if (move !== undefined) {
      e.preventDefault();
      setActive(move);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Tab') {
      setOpen(false);
    } else if (e.key.length === 1) {
      const k = e.key.toLowerCase();
      const start = active + 1;
      const order = [...options.slice(start), ...options.slice(0, start)];
      const hit = order.find((o) => o.label.toLowerCase().startsWith(k));
      if (hit) setActive(options.indexOf(hit));
    }
  }

  return (
    <div className={`dropdown-field${open ? ' is-open' : ''}`} ref={root}>
      <input type="hidden" name={name} value={current} />
      <button
        id={id}
        type="button"
        className="input dropdown-field__button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span>{selected.label}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {open && (
        <ul className="dropdown-field__list" role="listbox" id={listId} ref={list} aria-labelledby={id}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === selectedIndex}
              className={i === active ? 'is-active' : undefined}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
