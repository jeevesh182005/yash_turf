import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Button from '../ui/Button';
import turf1 from '../../assets/images/turf-1.jpg';
import turf2 from '../../assets/images/turf-2.jpg';
import { siteConfig } from '../../config/site';
import { ArrowRight } from 'lucide-react';

const gallery = [
  { img: turf1, label: 'Premium Pitch' },
  { img: turf2, label: 'Flood Lights' },
];

export default function VenuePreview() {
  const navigate = useNavigate();
  return (
    <section className="py-20 md:py-28 bg-surface/40">
      <div className="section-container">
        <SectionTitle
          eyebrow="The Venue"
          title="A Ground Built For Serious Cricket"
          description="High-quality synthetic turf, proper pitch markings, and flood lighting for day and night matches."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {gallery.map((g, idx) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative rounded-2xl overflow-hidden group h-72 md:h-96"
            >
              <img
                src={g.img}
                alt={g.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="absolute bottom-5 left-5 text-white font-semibold text-lg">{g.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {siteConfig.amenities.map((a, idx) => {
            const Icon = Icons[a.icon];
            return (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card rounded-xl p-5 flex flex-col items-center gap-3 text-center hover:border-primary/30 transition-colors"
              >
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-sm text-white/70 font-medium">{a.label}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" onClick={() => navigate('/venue')}>
            View Full Venue Details
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
