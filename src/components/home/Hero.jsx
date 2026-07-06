import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, CalendarCheck } from 'lucide-react';
import Button from '../ui/Button';
import turfImage from '../../assets/images/turf-1.jpg';

const stats = [
  { value: '500+', label: 'Happy Players' },
  { value: '4.9', label: 'Average Rating' },
  { value: '30 min', label: 'Slot Flexibility' },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={turfImage} alt="Yash Turf cricket ground" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="section-container relative z-10 flex flex-col items-center text-center pt-24 pb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-medium text-primary-light"
        >
          Kakkalur, Tiruvallur • Cricket Only
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] max-w-4xl glow-text"
        >
          Book Your <span className="gradient-text">Cricket Turf</span> Instantly
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-white/60 max-w-xl"
        >
          Simple. Fast. Reliable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10"
        >
          <Button size="lg" onClick={() => navigate('/book')}>
            <CalendarCheck className="h-5 w-5" />
            Book Now
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 grid grid-cols-3 gap-6 md:gap-14"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-2xl md:text-4xl font-bold text-white">{s.value}</span>
              <span className="text-xs md:text-sm text-white/40 mt-1">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-6 w-6 text-white/40" />
      </motion.div>
    </section>
  );
}
