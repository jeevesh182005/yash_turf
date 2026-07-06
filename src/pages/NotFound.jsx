import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, TriangleAlert } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
      >
        <TriangleAlert className="h-16 w-16 text-primary mx-auto mb-6" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="text-6xl font-bold text-white"
      >
        404
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-white/50 mt-3 max-w-sm"
      >
        The page you're looking for doesn't exist or has been moved.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <Button className="mt-8" size="lg" onClick={() => navigate('/')}>
          <Home className="h-5 w-5" />
          Back Home
        </Button>
      </motion.div>
    </div>
  );
}
