import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Phone, ShieldCheck, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { siteConfig } from '../config/site';
import logo from '../assets/images/logo.png';

export default function Login() {
  const [stage, setStage] = useState('phone'); // phone | otp | verifying | success
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(Array(siteConfig.otp.length).fill(''));
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(siteConfig.otp.resendSeconds);
  const inputRefs = useRef([]);
  const { sendOtp, verifyOtp } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.redirectTo || '/profile';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (stage !== 'otp') return;
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, resendTimer]);

  const onSubmitPhone = async (data) => {
    const cleanPhone = data.phone.replace(/\D/g, '');
    await sendOtp(cleanPhone);
    setPhone(cleanPhone);
    setStage('otp');
    setResendTimer(siteConfig.otp.resendSeconds);
    toast({ title: 'OTP Sent', description: `A verification code was sent to +91 ${cleanPhone}`, variant: 'success' });
    setTimeout(() => inputRefs.current[0]?.focus(), 300);
  };

  const handleOtpChange = (idx, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[idx] = value.slice(-1);
    setOtp(newOtp);
    setOtpError('');
    if (value && idx < otp.length - 1) inputRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== siteConfig.otp.length) {
      setOtpError('Please enter the complete 6-digit code.');
      return;
    }
    setStage('verifying');
    const result = await verifyOtp(phone, code);
    if (result.success) {
      setStage('success');
      setTimeout(() => navigate(redirectTo, { replace: true }), 1400);
    } else {
      setOtpError(result.error);
      setStage('otp');
      setOtp(Array(siteConfig.otp.length).fill(''));
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    await sendOtp(phone);
    setResendTimer(siteConfig.otp.resendSeconds);
    toast({ title: 'OTP Resent', description: 'A new code has been sent.', variant: 'success' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card w-full max-w-md rounded-2xl p-7 md:p-9 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="Yash Turf" className="h-16 w-16 rounded-full object-cover mb-4" />
          <h1 className="text-xl font-bold text-white">Welcome to Yash Turf</h1>
          <p className="text-sm text-white/40 mt-1">Sign in to continue your booking</p>
        </div>

        <AnimatePresence mode="wait">
          {stage === 'phone' && (
            <motion.form
              key="phone"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleSubmit(onSubmitPhone)}
              className="space-y-5"
            >
              <div>
                <label className="text-sm font-medium text-white/70 mb-2 block">Phone Number</label>
                <div className="flex gap-2">
                  <span className="h-12 px-4 rounded-xl bg-surface-2 border border-white/10 flex items-center text-sm text-white/60">
                    +91
                  </span>
                  <Input
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    error={errors.phone}
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit phone number' },
                    })}
                  />
                </div>
                {errors.phone && <p className="text-xs text-red-400 mt-1.5">{errors.phone.message}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Phone className="h-5 w-5" />}
                Continue
              </Button>
            </motion.form>
          )}

          {stage === 'otp' && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <button onClick={() => setStage('phone')} className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" /> Change number
              </button>

              <div>
                <p className="text-sm text-white/60 mb-1">Enter the 6-digit code sent to</p>
                <p className="text-sm font-semibold text-white mb-5">+91 {phone}</p>

                <div className="flex gap-2 justify-between">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (inputRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`OTP digit ${idx + 1}`}
                      className="h-12 w-11 sm:w-12 rounded-xl bg-surface-2 border border-white/10 text-center text-lg font-semibold text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  ))}
                </div>
                {otpError && <p className="text-xs text-red-400 mt-2">{otpError}</p>}
                <p className="text-[11px] text-white/30 mt-3">Hint: use 111111 for this demo.</p>
              </div>

              <Button size="lg" className="w-full" onClick={handleVerify}>
                <ShieldCheck className="h-5 w-5" />
                Verify & Continue
              </Button>

              <div className="text-center text-xs text-white/40">
                {resendTimer > 0 ? (
                  <span>Resend code in {resendTimer}s</span>
                ) : (
                  <button onClick={handleResend} className="text-primary font-medium hover:underline">
                    Resend Code
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {stage === 'verifying' && (
            <motion.div
              key="verifying"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-10 gap-4"
            >
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-sm text-white/50">Verifying your code...</p>
            </motion.div>
          )}

          {stage === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-10 gap-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                <CheckCircle2 className="h-16 w-16 text-primary" />
              </motion.div>
              <p className="text-white font-semibold">Login Successful!</p>
              <p className="text-sm text-white/40">Redirecting you now...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
