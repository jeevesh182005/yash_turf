import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const variants = {
  primary:
    'bg-primary text-black font-semibold hover:bg-primary-light shadow-[0_0_0_0_rgba(34,197,94,0)] hover:shadow-glow',
  outline:
    'border border-primary/40 text-primary hover:bg-primary/10',
  ghost: 'text-white/80 hover:text-white hover:bg-white/5',
  secondary: 'bg-surface-2 text-white border border-white/10 hover:border-primary/40',
  destructive: 'bg-red-600/90 text-white hover:bg-red-600',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
  icon: 'h-10 w-10',
};

const Button = forwardRef(
  ({ className, variant = 'primary', size = 'md', children, disabled, ...props }, ref) => {
    const [ripples, setRipples] = useState([]);

    const handleClick = (e) => {
      if (!disabled) {
        const rect = e.currentTarget.getBoundingClientRect();
        const id = Date.now();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setRipples((r) => [...r, { id, x, y }]);
        setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600);
      }
      props.onClick?.(e);
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: disabled ? 1 : 0.96 }}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        disabled={disabled}
        className={cn(
          'relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
        onClick={handleClick}
      >
        {children}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/30 animate-ping"
            style={{ left: r.x - 10, top: r.y - 10, width: 20, height: 20 }}
          />
        ))}
      </motion.button>
    );
  }
);
Button.displayName = 'Button';

export default Button;
