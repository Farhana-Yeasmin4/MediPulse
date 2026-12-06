import { createContext, useContext } from 'react';

// Kept apart from QuoteContext.jsx so React Fast Refresh can hot-reload the
// provider without creating a second context during development.
export const QuoteCtx = createContext({ openQuote: () => {} });
export const useQuote = () => useContext(QuoteCtx);
