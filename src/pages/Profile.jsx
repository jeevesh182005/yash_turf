import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, IndianRupee, Hash, LogOut, CalendarCheck, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import {
  getBookingsForUser,
  getBookingStatus,
  cancelBooking,
} from '../utils/booking';
import { formatDateDisplay, minutesToDisplay } from '../utils/time';

const STATUS_META = {
  upcoming: { label: 'Upcoming', variant: 'success' },
  completed: { label: 'Completed', variant: 'outline' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
};

function BookingCard({ booking, onCancel }) {
  const status = getBookingStatus(booking);
  const date = new Date(booking.dateISO);
  const meta = STATUS_META[status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="hover:border-primary/25">
        <CardContent className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 text-white/50 text-xs font-medium">
              <Hash className="h-3.5 w-3.5" /> {booking.id}
            </div>
            <Badge variant={meta.variant}>{meta.label}</Badge>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-white/70">
              <CalendarDays className="h-4 w-4 text-primary" />
              {formatDateDisplay(date)}
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Clock className="h-4 w-4 text-primary" />
              {minutesToDisplay(booking.startMins)} – {minutesToDisplay(booking.endMins)}
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <IndianRupee className="h-4 w-4 text-primary" />
              {booking.total} paid
            </div>
          </div>

          {status === 'upcoming' && (
            <Button variant="destructive" size="sm" className="w-full" onClick={() => onCancel(booking.id)}>
              <XCircle className="h-4 w-4" />
              Cancel Booking
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { redirectTo: '/profile' } });
      return;
    }
    setBookings(getBookingsForUser(user.phone));
  }, [isAuthenticated, user, navigate]);

  const grouped = useMemo(() => {
    const groups = { upcoming: [], completed: [], cancelled: [] };
    bookings.forEach((b) => groups[getBookingStatus(b)].push(b));
    return groups;
  }, [bookings]);

  const handleCancel = (id) => {
    cancelBooking(id);
    setBookings(getBookingsForUser(user.phone));
    toast({ title: 'Booking Cancelled', description: 'Your slot has been released.', variant: 'success' });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!isAuthenticated) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 md:pt-28 pb-24 min-h-screen"
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">My Bookings</h1>
            <p className="text-white/50 text-sm mt-1">+91 {user?.phone}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/book')}>
              <CalendarCheck className="h-4 w-4" />
              New Booking
            </Button>
            <Button variant="secondary" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="upcoming">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming ({grouped.upcoming.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({grouped.completed.length})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({grouped.cancelled.length})</TabsTrigger>
          </TabsList>

          {['upcoming', 'completed', 'cancelled'].map((key) => (
            <TabsContent key={key} value={key} className="mt-8">
              {grouped[key].length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <p className="text-white/40 text-sm">No {key} bookings yet.</p>
                  {key === 'upcoming' && (
                    <Button className="mt-5" onClick={() => navigate('/book')}>
                      <CalendarCheck className="h-4 w-4" />
                      Book Your First Slot
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {grouped[key].map((b) => (
                    <BookingCard key={b.id} booking={b} onCancel={handleCancel} />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </motion.div>
  );
}
