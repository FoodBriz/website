'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OTPVerificationProps {
  email: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
  onCancel: () => void;
}

export default function OTPVerification({ email, onVerify, onResend, onCancel }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');

  const startTimer = useCallback(() => {
    setTimeLeft(60);
    setCanResend(false);
    setError('');
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    setError('');

    const digit = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }

    if (index === 5 && digit) {
      const otpValue = [...newOtp.slice(0, 5), digit].join('');
      if (otpValue.length === 6) {
        handleVerify(otpValue);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;

    const newOtp = [...otp];
    pasted.split('').forEach((char, i) => {
      if (i < 6) newOtp[i] = char;
    });
    setOtp(newOtp);
    setError('');

    const nextEmptyIndex = newOtp.findIndex((d) => !d);
    const focusIndex = nextEmptyIndex === -1 ? 5 : Math.min(nextEmptyIndex, 5);
    document.getElementById(`otp-${focusIndex}`)?.focus();

    if (pasted.length === 6) {
      handleVerify(pasted);
    }
  };

  const handleVerify = (otpValue?: string) => {
    const value = otpValue || otp.join('');
    if (value.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onVerify(value);
    }, 1000);
  };

  const handleResend = () => {
    startTimer();
    onResend();
  };

  const maskEmail = (email: string) => {
    const [user, domain] = email.split('@');
    if (!domain) return email;
    const maskedUser = user.length > 2 ? user.slice(0, 2) + '***' : '***';
    return `${maskedUser}@${domain}`;
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Verify your email</h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          We've sent a 6-digit code to{' '}
          <span className="font-semibold text-slate-700">{maskEmail(email)}</span>
        </p>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-700 text-sm font-medium flex items-center gap-2"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center gap-2 sm:gap-3">
        {otp.map((digit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <input
              id={`otp-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              disabled={isLoading}
              className={`
                w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-black
                bg-slate-50 border-2 rounded-2xl
                text-slate-900 placeholder:text-slate-300
                focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white
                transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed
                ${digit ? 'border-orange-400 bg-orange-50/30' : 'border-slate-200'}
              `}
              autoFocus={index === 0}
            />
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={() => handleVerify()}
        disabled={otp.join('').length !== 6 || isLoading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="w-full px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:from-orange-700 hover:to-amber-700 hover:shadow-lg hover:shadow-orange-500/25 active:from-orange-800 active:to-amber-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Verifying...</span>
          </>
        ) : (
          'Verify'
        )}
      </motion.button>

      <div className="text-center space-y-3">
        <p className="text-slate-500 text-sm">
          Didn't receive the code?{' '}
          {canResend ? (
            <button
              onClick={handleResend}
              className="text-orange-600 hover:text-orange-700 font-bold hover:underline underline-offset-2 transition-all"
            >
              Resend
            </button>
          ) : (
            <span className="text-slate-400 font-medium">
              Resend in <span className="text-orange-600 font-bold tabular-nums">{timeLeft}s</span>
            </span>
          )}
        </p>
        <button
          onClick={onCancel}
          className="text-slate-400 hover:text-slate-600 text-sm font-medium hover:underline underline-offset-2 transition-all"
        >
          Change email
        </button>
      </div>
    </motion.div>
  );
}