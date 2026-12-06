import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import QuoteForm from './QuoteForm';
import { QuoteCtx } from './quoteStore';

export function QuoteProvider({ children }) {
  const [state, setState] = useState({ open: false, context: null, prefill: null });

  // prefill: { name, phone, treatment, destination } carried over from another form
  const openQuote = useCallback((context = null, prefill = null) => setState({ open: true, context, prefill }), []);
  const close = () => setState({ open: false, context: null, prefill: null });

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [state.open]);

  return (
    <QuoteCtx.Provider value={{ openQuote }}>
      {children}
      {state.open && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="modal__panel">
            <button className="modal__close" onClick={close} aria-label="Close">
              <X size={18} />
            </button>
            <h2 id="quote-title" style={{ fontSize: 'var(--fs-xl)', paddingRight: '2.5rem' }}>
              Book a free consultation
            </h2>
            <p className="muted small">Tell us a little about the patient. A coordinator will contact you the same day.</p>
            <QuoteForm context={state.context} prefill={state.prefill} autoFocus />
          </div>
        </div>
      )}
    </QuoteCtx.Provider>
  );
}

