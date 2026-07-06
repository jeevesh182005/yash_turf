import { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, variant = 'default', duration = 4000 }) => {
      const id = ++idCounter;
      setToasts((t) => [...t, { id, title, description, variant }]);
      if (duration) setTimeout(() => remove(id), duration);
      return id;
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast, remove }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className={`glass-card flex items-start gap-3 rounded-xl border p-4 shadow-lg ${
                t.variant === 'destructive'
                  ? 'border-red-500/40 bg-red-950/60'
                  : t.variant === 'success'
                  ? 'border-primary/40 bg-primary/10'
                  : 'border-white/10 bg-surface/95'
              }`}
              role="status"
            >
              {t.variant === 'destructive' ? (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              ) : t.variant === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              ) : (
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
              )}
              <div className="flex-1 min-w-0">
                {t.title && <p className="text-sm font-semibold text-white">{t.title}</p>}
                {t.description && <p className="text-xs text-white/60 mt-0.5">{t.description}</p>}
              </div>
              <button
                onClick={() => remove(t.id)}
                aria-label="Dismiss notification"
                className="text-white/40 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
