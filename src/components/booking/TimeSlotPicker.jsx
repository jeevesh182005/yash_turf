import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { generateTimeOptions } from '../../utils/time';
import { siteConfig } from '../../config/site';
import { cn } from '../../lib/utils';

const QUICK_PRESETS = [
  { label: '1 Hour', mins: 60 },
  { label: '1.5 Hours', mins: 90 },
  { label: '2 Hours', mins: 120 },
  { label: '3 Hours', mins: 180 },
];

export default function TimeSlotPicker({ startMins, endMins, onChangeStart, onChangeEnd, bookedRanges = [] }) {
  const options = useMemo(
    () => generateTimeOptions(siteConfig.operatingHours.open, siteConfig.operatingHours.close, siteConfig.slotIntervalMinutes),
    []
  );

  const isBooked = (mins) =>
    bookedRanges.some((r) => mins >= r.startMins && mins < r.endMins);

  const startOptions = options.filter((o) => o.value < options[options.length - 1].value);
  const endOptions = options.filter((o) => startMins !== null && o.value > startMins);

  const applyPreset = (mins) => {
    if (startMins === null) return;
    const newEnd = startMins + mins;
    const maxEnd = options[options.length - 1].value;
    onChangeEnd(Math.min(newEnd, maxEnd));
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-white mb-3">
          <Clock className="h-4 w-4 text-primary" />
          Start Time
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto pr-1">
          {startOptions.map((opt) => {
            const disabled = isBooked(opt.value);
            const selected = startMins === opt.value;
            return (
              <motion.button
                key={opt.value}
                disabled={disabled}
                whileTap={{ scale: disabled ? 1 : 0.95 }}
                onClick={() => onChangeStart(opt.value)}
                className={cn(
                  'h-10 rounded-lg text-xs font-medium border transition-colors duration-150',
                  disabled && 'opacity-30 cursor-not-allowed border-white/5 text-white/30 line-through',
                  !disabled && !selected && 'border-white/10 text-white/60 hover:border-primary/40 hover:text-primary',
                  selected && 'border-primary bg-primary text-black font-semibold'
                )}
              >
                {opt.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {startMins !== null && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
          <label className="flex items-center gap-2 text-sm font-medium text-white mb-3">
            <Clock className="h-4 w-4 text-primary" />
            End Time
          </label>

          <div className="flex flex-wrap gap-2 mb-3">
            {QUICK_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => applyPreset(p.mins)}
                className="px-3 py-1.5 rounded-full text-xs font-medium border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto pr-1">
            {endOptions.map((opt) => {
              const disabled = bookedRanges.some(
                (r) => startMins < r.endMins && opt.value > r.startMins
              );
              const selected = endMins === opt.value;
              return (
                <motion.button
                  key={opt.value}
                  disabled={disabled}
                  whileTap={{ scale: disabled ? 1 : 0.95 }}
                  onClick={() => onChangeEnd(opt.value)}
                  className={cn(
                    'h-10 rounded-lg text-xs font-medium border transition-colors duration-150',
                    disabled && 'opacity-30 cursor-not-allowed border-white/5 text-white/30 line-through',
                    !disabled && !selected && 'border-white/10 text-white/60 hover:border-primary/40 hover:text-primary',
                    selected && 'border-primary bg-primary text-black font-semibold'
                  )}
                >
                  {opt.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
