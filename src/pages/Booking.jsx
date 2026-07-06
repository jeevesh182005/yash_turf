import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, AlertCircle } from 'lucide-react';
import DatePicker from '../components/booking/DatePicker';
import TimeSlotPicker from '../components/booking/TimeSlotPicker';
import BookingSummary from '../components/booking/BookingSummary';
import Button from '../components/ui/Button';
import SectionTitle from '../components/common/SectionTitle';
import { calculatePrice } from '../utils/pricing';
import { formatDateKey } from '../utils/time';
import { getAllBookings } from '../utils/booking';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';

export default function Booking() {
  const [date, setDate] = useState(new Date());
  const [startMins, setStartMins] = useState(null);
  const [endMins, setEndMins] = useState(null);
  const { isAuthenticated } = useAuth();
  const { setDraft } = useBooking();
  const { toast } = useToast();
  const navigate = useNavigate();

  const dateKey = formatDateKey(date);

  const bookedRanges = useMemo(() => {
    return getAllBookings()
      .filter((b) => !b.cancelled && b.dateKey === dateKey)
      .map((b) => ({ startMins: b.startMins, endMins: b.endMins }));
  }, [dateKey]);

  useEffect(() => {
    setStartMins(null);
    setEndMins(null);
  }, [dateKey]);

  const priceData = useMemo(() => {
    if (startMins === null || endMins === null || endMins <= startMins) return null;
    return calculatePrice(date, startMins, endMins);
  }, [date, startMins, endMins]);

  const handleChangeStart = (val) => {
    setStartMins(val);
    if (endMins !== null && endMins <= val) setEndMins(null);
  };

  const handleProceed = () => {
    if (!priceData) {
      toast({ title: 'Incomplete selection', description: 'Please select a valid start and end time.', variant: 'destructive' });
      return;
    }
    const overlap = bookedRanges.some((r) => startMins < r.endMins && endMins > r.startMins);
    if (overlap) {
      toast({ title: 'Slot unavailable', description: 'This time overlaps with an existing booking.', variant: 'destructive' });
      return;
    }

    setDraft({
      dateKey,
      dateISO: date.toISOString(),
      startMins,
      endMins,
      priceData,
    });

    if (isAuthenticated) {
      navigate('/checkout-confirm');
    } else {
      navigate('/login', { state: { redirectTo: '/checkout-confirm' } });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 md:pt-28 pb-24 min-h-screen"
    >
      <div className="section-container">
        <SectionTitle
          align="left"
          eyebrow="Book Your Slot"
          title="Reserve Your Turf Time"
          description="Pick any date and any continuous duration in 30-minute steps — pricing calculates automatically."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <DatePicker selectedDate={date} onSelect={setDate} />

            {bookedRanges.length > 0 && (
              <div className="flex items-center gap-2 text-xs text-yellow-400/80 glass-card rounded-lg p-3">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Some time slots on this date are already booked and shown as unavailable below.
              </div>
            )}

            <div className="glass-card rounded-2xl p-5 md:p-6">
              <TimeSlotPicker
                startMins={startMins}
                endMins={endMins}
                onChangeStart={handleChangeStart}
                onChangeEnd={setEndMins}
                bookedRanges={bookedRanges}
              />
            </div>
          </div>

          <div className="space-y-5">
            <BookingSummary date={date} startMins={startMins} endMins={endMins} priceData={priceData} />
            <Button
              size="lg"
              className="w-full"
              disabled={!priceData}
              onClick={handleProceed}
            >
              <CalendarCheck className="h-5 w-5" />
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
