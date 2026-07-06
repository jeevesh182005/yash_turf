import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { Card, CardContent } from '../ui/Card';
import { siteConfig } from '../../config/site';

export default function Reviews() {
  return (
    <section className="py-20 md:py-28 bg-surface/40">
      <div className="section-container">
        <SectionTitle
          eyebrow="Testimonials"
          title="What Players Say"
          description="Trusted by cricket enthusiasts across Tiruvallur."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.reviews.map((r, idx) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card className="h-full hover:border-primary/30">
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < r.rating ? 'fill-primary text-primary' : 'text-white/15'}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">"{r.text}"</p>
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <div className="h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center text-xs font-semibold text-primary">
                      {r.initials}
                    </div>
                    <span className="text-sm font-medium text-white">{r.name}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
