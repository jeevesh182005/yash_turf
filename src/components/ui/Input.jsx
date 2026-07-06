import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Input = forwardRef(({ className, error, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full h-12 rounded-xl bg-surface-2 border border-white/10 px-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20',
        error && 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20',
        className
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export default Input;
