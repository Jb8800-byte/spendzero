'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { getAppState } from '@/lib/storage';
import NavMenu from '@/components/NavMenu';

export default function LandingPage() {
  const router = useRouter();
  const [hasChallenge, setHasChallenge] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const state = getAppState();
    if (state.currentChallenge) {
      setHasChallenge(true);
    }
    setIsLoaded(true);
  }, []);

  const handleStart = () => {
    if (hasChallenge) {
      router.push('/dashboard');
    } else {
      router.push('/setup');
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-[var(--coral)] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen px-6 py-8 relative">
      {/* Asymmetric nav */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <NavMenu />
      </header>

      {/* Hero section - asymmetric layout */}
      <div className="min-h-screen flex flex-col justify-center max-w-xl mx-auto pt-20">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-[var(--stone-400)] text-sm uppercase tracking-[0.2em] mb-6"
        >
          A mindful approach to money
        </motion.p>

        {/* Main headline - editorial serif */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="heading-display text-5xl sm:text-7xl mb-8"
        >
          <span className="text-[var(--cream)]">Spend</span>
          <span className="text-warm-gradient">Zero</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[var(--stone-300)] text-xl sm:text-2xl font-light leading-relaxed mb-12 max-w-md"
        >
          Master the art of intentional spending. Track your no-spend days and watch your savings bloom.
        </motion.p>

        {/* CTA - physical button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStart}
            className="btn-coral text-lg"
          >
            {hasChallenge ? 'Continue Your Journey' : 'Begin Your Journey'}
          </motion.button>
        </motion.div>

        {/* Minimal footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[var(--stone-500)] text-sm"
        >
          Your data stays on your device. Always.
        </motion.p>
      </div>

      {/* Asymmetric accent element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-0 right-0 w-[40vw] h-[40vh] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom right, rgba(224, 122, 95, 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Editorial stats section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="max-w-xl mx-auto pb-20"
      >
        <div className="divider-warm mb-12" />

        <div className="grid grid-cols-2 gap-12">
          <div>
            <p className="number-hero text-5xl sm:text-6xl text-warm-gradient mb-2">847K</p>
            <p className="text-[var(--stone-500)] text-sm uppercase tracking-wider">Days tracked</p>
          </div>
          <div>
            <p className="number-hero text-5xl sm:text-6xl text-warm-gradient mb-2">$2.1M</p>
            <p className="text-[var(--stone-500)] text-sm uppercase tracking-wider">Collectively saved</p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
