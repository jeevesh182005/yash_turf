import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/common/LoadingScreen';

import Home from './pages/Home';
import Venue from './pages/Venue';
import Booking from './pages/Booking';
import Login from './pages/Login';
import CheckoutConfirm from './pages/CheckoutConfirm';
import Confirmation from './pages/Confirmation';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/venue" element={<Venue />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout-confirm" element={<CheckoutConfirm />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function AppShell() {
  const location = useLocation();
  const hideChrome = location.pathname === '/login';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!hideChrome && <Navbar />}
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      {!hideChrome && <Footer />}
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BookingProvider>
            <BrowserRouter>
              <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
              {!loading && <AppShell />}
            </BrowserRouter>
          </BookingProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
