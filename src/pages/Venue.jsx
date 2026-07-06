import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ChevronLeft, ChevronRight, Phone, MapPin, CalendarCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';
import SectionTitle from '../components/common/SectionTitle';
import { siteConfig } from '../config/site';
import turf1 from '../assets/images/turf-1.jpg';
import turf2 from '../assets/images/turf-2.jpg';

const images = [turf1, turf2, turf1, turf2];

export default function Venue() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const next = () => setActive((a) => (a + 1) % images.length);
  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 md:pt-28 pb-20"
    >
      <div className="section-container">
        <SectionTitle
          align="left"
          eyebrow="The Venue"
          title="Yash Turf, Kakkalur"
          description="A dedicated single cricket turf with professional-grade artificial grass, proper pitch markings, and full flood lighting for night matches."
        />

        <div className="mt-10 relative rounded-2xl overflow-hidden h-72 sm:h-96 md:h-[480px] glass-card">
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={images[active]}
              alt={`Yash Turf gallery image ${active + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === active ? 'w-6 bg-primary' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {siteConfig.amenities.map((a) => {
                  const Icon = Icons[a.icon];
                  return (
                    <div key={a.label} className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 text-center">
                      <Icon className="h-6 w-6 text-primary" />
                      <span className="text-xs text-white/70 font-medium">{a.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Pitch Details</h3>
              <div className="glass-card rounded-xl p-6 space-y-3 text-sm text-white/60 leading-relaxed">
                <p>Full-size artificial cricket turf with a dedicated batting strip, proper boundary markings, and stump setup at both ends.</p>
                <p>Surrounded by safety netting to keep the ball in play and protect nearby structures. Flood lights installed for clear night visibility.</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Venue Rules</h3>
              <Accordion
                items={siteConfig.rules.map((r, idx) => ({
                  title: `Rule ${idx + 1}`,
                  content: r,
                }))}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-white mb-4">Pricing Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/60">
                  <span>Weekday Day</span>
                  <span className="text-white font-medium">₹{siteConfig.pricing.weekday.day.rate}/hr</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Weekday Night</span>
                  <span className="text-white font-medium">₹{siteConfig.pricing.weekday.night.rate}/hr</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Weekend Day</span>
                  <span className="text-white font-medium">₹{siteConfig.pricing.weekend.day.rate}/hr</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Weekend Night</span>
                  <span className="text-white font-medium">₹{siteConfig.pricing.weekend.night.rate}/hr</span>
                </div>
              </div>
              <Button className="w-full mt-6" size="lg" onClick={() => navigate('/book')}>
                <CalendarCheck className="h-4 w-4" />
                Book Now
              </Button>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-white/60">{siteConfig.address.full}</p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open(`tel:${siteConfig.phone}`)}
              >
                <Phone className="h-4 w-4" />
                Call {siteConfig.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
