import { motion } from 'framer-motion';
import { Phone, AtSign, MapPin } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Button from '../ui/Button';
import { siteConfig } from '../../config/site';

export default function LocationSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-surface/40 scroll-mt-20">
      <div className="section-container">
        <SectionTitle eyebrow="Find Us" title="Location & Contact" />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden glass-card h-80 lg:h-full min-h-[320px]"
          >
            <iframe
              title="Yash Turf Location"
              src={siteConfig.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-center gap-6"
          >
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="text-white font-medium">Address</p>
                <p className="text-sm text-white/50 mt-1">
                  {siteConfig.address.line1}<br />
                  {siteConfig.address.line2}<br />
                  {siteConfig.address.line3}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="text-white font-medium">Phone</p>
                <p className="text-sm text-white/50 mt-1">{siteConfig.phoneDisplay}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Button className="flex-1" onClick={() => window.open(`tel:${siteConfig.phone}`)}>
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => window.open(siteConfig.instagram, '_blank')}
              >
                <AtSign className="h-4 w-4" />
                Instagram
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
