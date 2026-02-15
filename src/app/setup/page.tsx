'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useChallenge } from '@/hooks/useChallenge';
import NavMenu from '@/components/NavMenu';

const DURATION_OPTIONS = [
  { days: 7 as const, label: 'One Week', description: 'A gentle start', numeral: 'VII' },
  { days: 14 as const, label: 'Two Weeks', description: 'Build momentum', numeral: 'XIV' },
  { days: 30 as const, label: 'One Month', description: 'Form lasting habits', numeral: 'XXX' },
  { days: 60 as const, label: 'Two Months', description: 'The ultimate test', numeral: 'LX' },
];

export default function SetupPage() {
  const router = useRouter();
  const { startChallenge, isLoaded } = useChallenge();
  const [selectedDuration, setSelectedDuration] = useState<7 | 14 | 30 | 60 | null>(null);

  const handleStart = () => {
    if (!selectedDuration) return;
    startChallenge(selectedDuration);
    router.push('/dashboard');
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
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="mb-10">
            <NavMenu />
          </div>

          <p className="text-[var(--stone-500)] text-sm uppercase tracking-[0.2em] mb-3">Begin your journey</p>
          <h1 className="heading-display text-4xl sm:text-5xl text-[var(--cream)] mb-4">
            Choose Your<br />Challenge
          </h1>
          <p className="text-[var(--stone-400)] text-lg">
            How long can you go without unnecessary spending?
          </p>
        </motion.div>

        {/* Duration options - editorial asymmetric */}
        <div className="space-y-4 mb-12">
          {DURATION_OPTIONS.map((option, index) => (
            <motion.button
              key={option.days}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedDuration(option.days)}
              className={`
                w-full p-6 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden
                ${selectedDuration === option.days
                  ? 'card-elevated border-[var(--coral)]/50'
                  : 'card-editorial border-[var(--stone-800)] hover:border-[var(--stone-600)]'
                }
              `}
            >
              {/* Warm glow when selected */}
              {selectedDuration === option.days && (
                <motion.div
                  layoutId="selection-glow"
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: 'radial-gradient(ellipse at left, var(--coral) 0%, transparent 70%)',
                  }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                />
              )}

              <div className="flex items-center justify-between relative">
                <div className="flex items-center gap-6">
                  {/* Roman numeral */}
                  <span className={`font-editorial text-3xl ${
                    selectedDuration === option.days ? 'text-[var(--coral)]' : 'text-[var(--stone-600)]'
                  }`}>
                    {option.numeral}
                  </span>

                  <div>
                    <h3 className={`text-lg font-medium ${
                      selectedDuration === option.days ? 'text-[var(--cream)]' : 'text-[var(--stone-300)]'
                    }`}>
                      {option.label}
                    </h3>
                    <p className="text-[var(--stone-500)] text-sm">{option.description}</p>
                  </div>
                </div>

                {/* Selection indicator */}
                <div
                  className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${selectedDuration === option.days
                      ? 'border-[var(--coral)] bg-[var(--coral)]'
                      : 'border-[var(--stone-600)]'
                    }
                  `}
                >
                  {selectedDuration === option.days && (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                    >
                      <path d="M1 4L3.5 6.5L9 1" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Tips - editorial style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="card-editorial rounded-2xl p-6 mb-8"
        >
          <p className="font-editorial italic text-[var(--stone-400)] mb-4">A few things to know</p>
          <ul className="space-y-3 text-sm text-[var(--stone-500)]">
            <li className="flex items-start gap-3">
              <span className="text-[var(--coral)] mt-0.5">◆</span>
              <span>Essentials are allowed — groceries, bills, medicine</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--coral)] mt-0.5">◆</span>
              <span>Log avoided purchases to see your real savings</span>
            </li>
          </ul>
        </motion.div>

        {/* Start button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.button
            whileHover={selectedDuration ? { scale: 1.02 } : {}}
            whileTap={selectedDuration ? { scale: 0.98 } : {}}
            onClick={handleStart}
            disabled={!selectedDuration}
            className={`
              w-full py-5 rounded-full font-medium text-lg transition-all duration-300
              ${selectedDuration
                ? 'btn-coral'
                : 'bg-[var(--ink-elevated)] text-[var(--stone-600)] cursor-not-allowed border border-[var(--stone-800)]'
              }
            `}
          >
            {selectedDuration
              ? `Begin ${selectedDuration}-Day Journey`
              : 'Select a Duration'}
          </motion.button>
        </motion.div>
      </div>
    </main>
  );
}
