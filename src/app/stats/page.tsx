'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useChallenge } from '@/hooks/useChallenge';
import StatsCard from '@/components/StatsCard';
import NavMenu from '@/components/NavMenu';

export default function StatsPage() {
  const router = useRouter();
  const { state, isLoaded, endChallenge } = useChallenge();

  useEffect(() => {
    if (isLoaded && !state.currentChallenge) {
      router.push('/');
    }
  }, [isLoaded, state.currentChallenge, router]);

  if (!isLoaded || !state.currentChallenge) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-[var(--coral)] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen px-6 py-8 pb-24 relative">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <div className="mb-10">
            <NavMenu />
          </div>

          <p className="text-[var(--stone-500)] text-sm uppercase tracking-[0.2em] mb-3">Your progress</p>
          <h1 className="heading-display text-4xl sm:text-5xl text-[var(--cream)] mb-4">
            Stats & Share
          </h1>
          <p className="text-[var(--stone-400)] text-lg">
            Share your achievements with the world
          </p>
        </motion.div>

        {/* Stats card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          <StatsCard challenge={state.currentChallenge} />
        </motion.div>

        {/* End challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              endChallenge();
              router.push('/setup');
            }}
            className="w-full py-4 rounded-full border border-[var(--stone-700)] text-[var(--stone-400)] font-medium hover:border-[var(--stone-500)] hover:text-[var(--cream)] transition-all"
          >
            End Journey & Start New
          </motion.button>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <blockquote className="font-editorial italic text-[var(--stone-500)] text-lg leading-relaxed mb-3">
            &ldquo;The habit of saving is itself an education; it fosters every virtue, teaches
            self-denial, and broadens the mind.&rdquo;
          </blockquote>
          <cite className="text-[var(--stone-600)] text-sm not-italic">— T.T. Munger</cite>
        </motion.div>
      </div>
    </main>
  );
}
