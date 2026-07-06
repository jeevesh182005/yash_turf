import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Loader2, ShieldCheck, CreditCard } from 'lucide-react';
import Button from '../components/ui/Button';
import BookingSummary from '../components/booking/BookingSummary';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { generateBookingId, saveBooking } from '../utils/booking';

export default function CheckoutConfirm() {
  const { draft, clearDraft } = useBooking();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { redirectTo: '/checkout-confirm' } });
      return;
    }
    if (!draft) {
      navigate('/book');
    }
  }, [draft, isAuthenticated, navigate]);

  if (!draft) return null;

  const date = new Date(draft.dateISO);

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise((res) => setTimeout(res, 1600));
    const booking = {
      id: generateBookingId(),
      phone: user.phone,
      dateKey: draft.dateKey,
      dateISO: draft.dateISO,
      startMins: draft.startMins,
      endMins: draft.endMins,
      total: draft.priceData.total,
      createdAt: new Date().toISOString(),
      cancelled: false,
    };
    saveBooking(booking);
    clearDraft();
    navigate('/confirmation', { state: { booking } });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 md:pt-28 pb-24 min-h-screen"
    >
      <div className="section-container max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Confirm & Pay</h1>
        <p className="text-white/50 text-sm mb-8">Review your booking details before confirming.</p>

        <BookingSummary date={date} startMins={draft.startMins} endMins={draft.endMins} priceData={draft.priceData} />

        <div className="glass-card rounded-xl p-4 mt-5 flex items-center gap-3 text-xs text-white/50">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
          No payment gateway is connected yet — this is a simulated, secure confirmation for demo purposes.
        </div>

        <Button size="lg" className="w-full mt-6" onClick={handlePayment} disabled={processing}>
          {processing ? <Loader2 className="h-5 w-5 animate-spin" /> : <CreditCard className="h-5 w-5" />}
          {processing ? 'Processing Payment...' : 'Proceed To Payment'}
        </Button>
      </div>
    </motion.div>
  );
}
