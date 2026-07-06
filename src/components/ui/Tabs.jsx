import { createContext, useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const TabsContext = createContext(null);

export function Tabs({ defaultValue, value, onValueChange, children, className }) {
  const [internal, setInternal] = useState(defaultValue);
  const active = value !== undefined ? value : internal;
  const setActive = onValueChange || setInternal;
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-xl bg-surface-2 border border-white/10 p-1',
        className
      )}
      role="tablist"
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, className }) {
  const { active, setActive } = useContext(TabsContext);
  const isActive = active === value;
  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={() => setActive(value)}
      className={cn(
        'relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 z-0',
        isActive ? 'text-black' : 'text-white/60 hover:text-white',
        className
      )}
    >
      {isActive && (
        <motion.span
          layoutId="tab-bg"
          className="absolute inset-0 rounded-lg bg-primary -z-10"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }) {
  const { active } = useContext(TabsContext);
  if (active !== value) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
