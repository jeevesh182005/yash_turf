import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { siteConfig } from '../../config/site';

export default function Rules() {
  return (
    <section className="py-20 md:py-28">
      <div className="section-container">
        <SectionTitle eyebrow="Guidelines" title="Venue Rules" description="A few simple rules to keep the ground great for everyone." />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {siteConfig.rules.map((rule, idx) => (
            <motion.div
              key={rule}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card rounded-xl p-4 flex items-center gap-3"
            >
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span className="text-sm text-white/70">{rule}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
