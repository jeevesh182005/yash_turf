import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function Sheet({ open, onClose, children, side = 'right' }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const x = side === 'right' ? ['100%', '0%'] : ['-100%', '0%'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95]">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className={`absolute top-0 ${side}-0 h-full w-[85%] max-w-sm bg-surface border-l border-white/10 shadow-2xl flex flex-col`}
            initial={{ x: x[0] }}
            animate={{ x: x[1] }}
            exit={{ x: x[0] }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
            >
              <X className="h-6 w-6" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
