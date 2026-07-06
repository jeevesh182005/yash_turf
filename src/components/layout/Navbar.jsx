import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, CalendarCheck, User } from 'lucide-react';
import Button from '../ui/Button';
import Sheet from '../ui/Sheet';
import { siteConfig } from '../../config/site';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/images/logo.png';

const links = [
  { to: '/', label: 'Home' },
  { to: '/venue', label: 'Venue' },
  { to: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} alt="Yash Turf logo" className="h-9 w-9 md:h-10 md:w-10 rounded-full object-cover" />
          <span className="font-bold text-lg md:text-xl text-white tracking-tight">
            Yash <span className="text-primary">Turf</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-white/70 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && (
            <button
              onClick={() => navigate('/profile')}
              aria-label="View profile"
              className="h-10 w-10 rounded-full flex items-center justify-center border border-white/10 text-white/70 hover:text-primary hover:border-primary/40 transition-colors"
            >
              <User className="h-5 w-5" />
            </button>
          )}
          <Button size="md" onClick={() => navigate('/book')}>
            <CalendarCheck className="h-4 w-4" />
            Book Now
          </Button>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      <Sheet open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div className="flex flex-col h-full p-6 pt-16">
          <div className="flex items-center gap-2.5 mb-10">
            <img src={logo} alt="Yash Turf logo" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-bold text-lg text-white">
              Yash <span className="text-primary">Turf</span>
            </span>
          </div>
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive ? 'text-primary bg-primary/10' : 'text-white/70 hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {isAuthenticated && (
              <NavLink
                to="/profile"
                onClick={() => setDrawerOpen(false)}
                className="py-3.5 px-3 rounded-lg text-base font-medium text-white/70 hover:bg-white/5"
              >
                My Bookings
              </NavLink>
            )}
          </div>
          <div className="mt-auto flex flex-col gap-3">
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                setDrawerOpen(false);
                navigate('/book');
              }}
            >
              <CalendarCheck className="h-5 w-5" />
              Book Now
            </Button>
            <a href={`tel:${siteConfig.phone}`} className="text-center text-sm text-white/50">
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </Sheet>
    </motion.header>
  );
}
