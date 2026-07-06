import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Download, Home, CalendarDays, Clock, IndianRupee, Hash } from 'lucide-react';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import Separator from '../components/ui/Separator';
import { formatDateDisplay, minutesToDisplay } from '../utils/time';

export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    if (!booking) navigate('/');
  }, [booking, navigate]);

  if (!booking) return null;
  const date = new Date(booking.dateISO);

  const handleDownload = () => {
    const content = `YASH TURF - BOOKING RECEIPT
========================================
Booking ID: ${booking.id}
Date: ${formatDateDisplay(date)}
Time: ${minutesToDisplay(booking.startMins)} - ${minutesToDisplay(booking.endMins)}
Total Paid: Rs. ${booking.total}
Phone: ${booking.phone}
========================================
Thank you for booking with Yash Turf!`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `YashTurf_Receipt_${booking.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.15 }}
          >
            <div className="h-24 w-24 rounded-full bg-primary/15 flex items-center justify-center shadow-glow">
              <CheckCircle2 className="h-14 w-14 text-primary" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl font-bold text-white mt-6"
          >
            Booking Confirmed!
          </motion.h1>
          <p className="text-white/50 text-sm mt-2 text-center">
            Your turf is reserved. See you on the pitch!
          </p>
        </div>

        <Card>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-white/50 text-sm"><Hash className="h-4 w-4" /> Booking ID</span>
              <span className="text-primary font-bold tracking-wide">{booking.id}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-white/50 text-sm"><CalendarDays className="h-4 w-4" /> Date</span>
              <span className="text-white font-medium text-sm">{formatDateDisplay(date)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-white/50 text-sm"><Clock className="h-4 w-4" /> Time</span>
              <span className="text-white font-medium text-sm">
                {minutesToDisplay(booking.startMins)} – {minutesToDisplay(booking.endMins)}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">Total Paid</span>
              <span className="flex items-center text-xl font-bold text-primary">
                <IndianRupee className="h-4 w-4" />
                {booking.total}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <Button variant="outline" className="flex-1" onClick={handleDownload}>
            <Download className="h-4 w-4" />
            Download Receipt
          </Button>
          <Button className="flex-1" onClick={() => navigate('/')}>
            <Home className="h-4 w-4" />
            Back Home
          </Button>
        </div>

        <p className="text-center text-xs text-white/30 mt-6">
          View this and other bookings anytime in <Link to="/profile" className="text-primary hover:underline">My Bookings</Link>.
        </p>
      </motion.div>
    </div>
  );
}
