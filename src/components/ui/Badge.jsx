import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-primary/15 text-primary border-primary/30',
  outline: 'bg-transparent text-white/70 border-white/20',
  success: 'bg-primary/15 text-primary border-primary/30',
  warning: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  destructive: 'bg-red-500/15 text-red-400 border-red-500/30',
};

export default function Badge({ className, variant = 'default', children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
