import { cn } from '../../lib/utils';

export default function Separator({ className, orientation = 'horizontal' }) {
  return (
    <div
      className={cn(
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px h-full',
        'bg-white/10',
        className
      )}
    />
  );
}
