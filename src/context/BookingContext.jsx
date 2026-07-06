import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext(null);

const DRAFT_KEY = 'yashturf_draft_booking';

export function BookingProvider({ children }) {
  const [draft, setDraft] = useState(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (draft) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  const clearDraft = () => {
    setDraft(null);
    sessionStorage.removeItem(DRAFT_KEY);
  };

  return (
    <BookingContext.Provider value={{ draft, setDraft, clearDraft }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
