import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { Card, CardContent } from '../ui/Card';
import { siteConfig } from '../../config/site';

export default function WhyChoose() {
  return (
    <section className="py-20 md:py-28">
      <div className="section-container">
        <SectionTitle
          eyebrow="Why Yash Turf"
          title="Why Choose Yash Turf"
          description="Everything you need for the perfect game, all in one place."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.features.map((f, idx) => {
            const Icon = Icons[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Card className="h-full hover:border-primary/30 hover:shadow-glow-sm">
                  <CardContent className="flex flex-col gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
