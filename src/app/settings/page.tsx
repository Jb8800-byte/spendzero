'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useChallenge } from '@/hooks/useChallenge';
import NavMenu from '@/components/NavMenu';
import { parseLocalDate } from '@/lib/storage';

export default function SettingsPage() {
  const router = useRouter();
  const { state, isLoaded, endChallenge } = useChallenge();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  const handleResetAll = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('spendzero_data');
      window.location.href = '/';
    }
  };

  const handleEndChallenge = () => {
    endChallenge();
    router.push('/');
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
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-12"
        >
          <NavMenu />
          <h1 className="heading-display text-xl text-[var(--cream)]">Settings</h1>
          <div className="w-10" />
        </motion.header>

        <div className="space-y-6">
          {/* Current Challenge */}
          <AnimatePresence>
            {state.currentChallenge && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-elevated rounded-2xl p-6"
              >
                <h2 className="font-editorial text-lg text-[var(--cream)] mb-6">Current Journey</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--stone-500)] text-sm">Duration</span>
                    <span className="text-[var(--cream)] font-medium">{state.currentChallenge.duration} days</span>
                  </div>
                  <div className="divider-warm" />
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--stone-500)] text-sm">Started</span>
                    <span className="text-[var(--cream)] font-medium">
                      {parseLocalDate(state.currentChallenge.startDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="divider-warm" />
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--stone-500)] text-sm">Impulses logged</span>
                    <span className="text-[var(--coral)] font-medium number-display">{state.currentChallenge.savedPurchases.length}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowEndConfirm(true)}
                  className="w-full py-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-medium hover:bg-red-500/15 transition-all"
                >
                  End Journey Early
                </motion.button>
              </motion.section>
            )}
          </AnimatePresence>

          {/* History */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-elevated rounded-2xl p-6"
          >
            <h2 className="font-editorial text-lg text-[var(--cream)] mb-6">History</h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[var(--stone-500)] text-sm">Completed journeys</span>
                <span className="text-[var(--cream)] font-medium number-display">{state.completedChallenges.length}</span>
              </div>
              <div className="divider-warm" />
              <div className="flex justify-between items-center">
                <span className="text-[var(--stone-500)] text-sm">Total saved (all time)</span>
                <span className="text-[var(--coral)] font-medium number-display">${state.totalSaved.toFixed(2)}</span>
              </div>
            </div>
          </motion.section>

          {/* Data & Privacy */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-elevated rounded-2xl p-6"
          >
            <h2 className="font-editorial text-lg text-[var(--cream)] mb-4">Data & Privacy</h2>

            <p className="text-sm text-[var(--stone-500)] mb-6 leading-relaxed">
              All your data is stored locally on this device. Nothing is sent to any server. Your privacy is respected.
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowResetConfirm(true)}
              className="w-full py-4 rounded-xl border border-[var(--stone-700)] text-[var(--stone-400)] font-medium hover:border-red-500/30 hover:text-red-400 transition-all"
            >
              Reset All Data
            </motion.button>
          </motion.section>

          {/* About */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-elevated rounded-2xl p-6"
          >
            <h2 className="font-editorial text-lg text-[var(--cream)] mb-6">About</h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[var(--stone-500)] text-sm">Version</span>
                <span className="text-[var(--cream)] font-medium">1.0.0</span>
              </div>
              <div className="divider-warm" />
              <div className="flex justify-between items-center">
                <span className="text-[var(--stone-500)] text-sm">Website</span>
                <span className="text-[var(--coral)] font-medium">SPENDZERO.net</span>
              </div>
            </div>
          </motion.section>
        </div>
      </div>

      {/* End Challenge Modal */}
      <AnimatePresence>
        {showEndConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setShowEndConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-sm card-elevated rounded-3xl p-8"
            >
              <div className="text-center mb-8">
                <span className="text-5xl block mb-4">⚠️</span>
                <h3 className="font-editorial text-2xl text-[var(--cream)] mb-2">End Journey?</h3>
                <p className="text-[var(--stone-500)] text-sm">
                  Your progress will be saved to history, but you&apos;ll need to start a new journey.
                </p>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowEndConfirm(false)}
                  className="flex-1 btn-ghost"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEndChallenge}
                  className="flex-1 py-4 rounded-xl bg-red-500 text-white font-medium"
                >
                  End It
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset All Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setShowResetConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-sm card-elevated rounded-3xl p-8"
            >
              <div className="text-center mb-8">
                <span className="text-5xl block mb-4">🗑️</span>
                <h3 className="font-editorial text-2xl text-[var(--cream)] mb-2">Reset Everything?</h3>
                <p className="text-[var(--stone-500)] text-sm">
                  This will permanently delete all journeys, saved purchases, and history. This cannot be undone.
                </p>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 btn-ghost"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleResetAll}
                  className="flex-1 py-4 rounded-xl bg-red-500 text-white font-medium"
                >
                  Reset All
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
