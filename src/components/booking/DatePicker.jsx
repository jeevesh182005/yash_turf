import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { isPastDay, isSameDay, isWeekend } from '../../utils/time';
import { cn } from '../../lib/utils';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAY_NAMES = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function DatePicker({ selectedDate, onSelect }) {
  const [viewDate, setViewDate] = useState(new Date(selectedDate || new Date()));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const changeMonth = (delta) => {
    setViewDate(new Date(year, month + delta, 1));
  };

  const today = new Date();

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => changeMonth(-1)}
          aria-label="Previous month"
          className="h-8 w-8 rounded-lg flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-white">
          {MONTH_NAMES[month]} {year}
        </span>
        <button
          onClick={() => changeMonth(1)}
          aria-label="Next month"
          className="h-8 w-8 rounded-lg flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAY_NAMES.map((d, i) => (
          <div key={i} className="text-center text-[11px] font-medium text-white/30 py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, idx) => {
          if (!date) return <div key={idx} />;
          const past = isPastDay(date);
          const isToday = isSameDay(date, today);
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const weekend = isWeekend(date);

          return (
            <motion.button
              key={idx}
              disabled={past}
              whileTap={{ scale: past ? 1 : 0.9 }}
              onClick={() => !past && onSelect(date)}
              className={cn(
                'relative h-10 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center justify-center',
                past && 'text-white/15 cursor-not-allowed',
                !past && !isSelected && 'text-white/70 hover:bg-primary/10 hover:text-primary',
                isSelected && 'bg-primary text-black font-semibold',
                !past && !isSelected && isToday && 'ring-1 ring-primary/50',
                !past && !isSelected && weekend && 'text-primary-light'
              )}
            >
              {date.getDate()}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] text-white/40">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full ring-1 ring-primary/50" /> Today
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-primary-light/70" /> Weekend rate
        </span>
      </div>
    </div>
  );
}
