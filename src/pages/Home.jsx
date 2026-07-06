import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import WhyChoose from '../components/home/WhyChoose';
import VenuePreview from '../components/home/VenuePreview';
import PricingSection from '../components/home/PricingSection';
import Reviews from '../components/home/Reviews';
import Rules from '../components/home/Rules';
import LocationSection from '../components/home/LocationSection';

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Hero />
      <WhyChoose />
      <VenuePreview />
      <PricingSection />
      <Reviews />
      <Rules />
      <LocationSection />
    </motion.div>
  );
}
