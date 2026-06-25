'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import GoogleAuthButton from './GoogleAuthButton';
import OTPVerification from './OTPVerification';

interface SignupFormProps {
  onSignup?: (data: { email: string; name: string }) => void;
}

export default function SignupForm({ onSignup }: SignupFormProps) {
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleOTPVerify = (otp: string) => {
    console.log('OTP verified:', otp);
    onSignup?.({ email, name });
  };

  const handleResendOTP = () => {
    console.log('Resending OTP to:', email);
  };

  const handleCancelOTP = () => {
    setStep('email');
    setError('');
  };

  if (step === 'otp') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <OTPVerification
          email={email}
          onVerify={handleOTPVerify}
          onResend={handleResendOTP}
          onCancel={handleCancelOTP}
        />
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleEmailSubmit}
      className="space-y-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <AnimatePresence mode="wait">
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

      <div>
        <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 placeholder:text-slate-400"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 mb-2 block">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          required
          className="w-4 h-4 mt-1 text-orange-600 rounded-lg border-slate-300 focus:ring-orange-500 focus:ring-2 cursor-pointer accent-orange-600 shrink-0"
        />
        <label className="text-sm text-slate-600 leading-relaxed">
          I agree to the{' '}
          <Link
            href="/terms"
            className="text-orange-600 hover:text-orange-700 font-bold hover:underline underline-offset-2 transition-all"
          >
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link
            href="/privacy"
            className="text-orange-600 hover:text-orange-700 font-bold hover:underline underline-offset-2 transition-all"
          >
            Privacy Policy
          </Link>
        </label>
      </div>

      <motion.button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="w-full px-6 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:from-orange-700 hover:to-amber-700 hover:shadow-lg hover:shadow-orange-500/25 active:from-orange-800 active:to-amber-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Sending code...</span>
          </>
        ) : (
          'Continue with Email'
        )}
      </motion.button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-slate-400 font-medium">Or sign up with</span>
        </div>
      </div>

      <GoogleAuthButton type="signup" />

      <p className="text-center text-slate-500 text-sm">
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-orange-600 hover:text-orange-700 font-bold hover:underline underline-offset-2 transition-all"
        >
          Sign in
        </Link>
      </p>
    </motion.form>
  );
}