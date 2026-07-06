import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { Card, CardContent } from '../ui/Card';
import Button from '../ui/Button';
import { siteConfig } from '../../config/site';

function PriceCard({ title, badge, day, night, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="h-full hover:border-primary/30">
        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/15 text-primary">{badge}</span>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-surface-2">
            <div className="flex items-center gap-3">
              <Sun className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-white">6 AM – 6 PM</p>
                <p className="text-xs text-white/40">Day Rate</p>
              </div>
            </div>
            <p className="text-xl font-bold text-white">₹{day}<span className="text-sm text-white/40">/hr</span></p>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-surface-2">
            <div className="flex items-center gap-3">
              <Moon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-white">6 PM – 12 AM</p>
                <p className="text-xs text-white/40">Night Rate</p>
              </div>
            </div>
            <p className="text-xl font-bold text-white">₹{night}<span className="text-sm text-white/40">/hr</span></p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function PricingSection() {
  const navigate = useNavigate();
  return (
    <section className="py-20 md:py-28">
      <div className="section-container">
        <SectionTitle
          eyebrow="Pricing"
          title="Simple, Transparent Pricing"
          description="Pricing automatically adjusts based on the day and time you book — no surprises."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <PriceCard
            title="Weekdays"
            badge="Mon – Fri"
            day={siteConfig.pricing.weekday.day.rate}
            night={siteConfig.pricing.weekday.night.rate}
            delay={0}
          />
          <PriceCard
            title="Weekend"
            badge="Sat – Sun"
            day={siteConfig.pricing.weekend.day.rate}
            night={siteConfig.pricing.weekend.night.rate}
            delay={0.1}
          />
        </div>

        <p className="mt-8 text-center text-sm text-white/40 max-w-lg mx-auto">
          Booking for a duration that spans both day and night rates? We automatically split the bill —
          you only pay the exact rate for each portion of your slot.
        </p>

        <div className="mt-10 flex justify-center">
          <Button size="lg" onClick={() => navigate('/book')}>
            Check Availability
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
