import { motion } from 'framer-motion';
import { CalendarDays, Clock, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import Separator from '../ui/Separator';
import { formatDateDisplay, minutesToDisplay, formatDuration } from '../../utils/time';

export default function BookingSummary({ date, startMins, endMins, priceData }) {
  if (!date || startMins === null || endMins === null || !priceData) {
    return (
      <Card>
        <CardContent className="text-center text-white/40 text-sm py-10">
          Select a date and time to see your booking summary.
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="border-primary/20 shadow-glow-sm">
        <CardContent className="space-y-5">
          <h3 className="text-lg font-semibold text-white">Booking Summary</h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-white/50"><CalendarDays className="h-4 w-4" /> Date</span>
              <span className="text-white font-medium text-right">{formatDateDisplay(date)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-white/50"><Clock className="h-4 w-4" /> Time</span>
              <span className="text-white font-medium">
                {minutesToDisplay(startMins)} – {minutesToDisplay(endMins)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Duration</span>
              <span className="text-white font-medium">{formatDuration(priceData.durationMins)}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            {priceData.segments.map((seg, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-white/50">
                  {seg.label} · {formatDuration(seg.durationMins)} @ ₹{seg.rate}/hr
                </span>
                <span className="text-white font-medium">₹{Math.round(seg.amount)}</span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-white">Grand Total</span>
            <span className="flex items-center text-2xl font-bold text-primary">
              <IndianRupee className="h-5 w-5" />
              {priceData.total}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
