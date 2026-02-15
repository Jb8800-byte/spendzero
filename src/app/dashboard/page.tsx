'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useChallenge } from '@/hooks/useChallenge';
import StreakCounter from '@/components/StreakCounter';
import CalendarGrid from '@/components/CalendarGrid';
import SavingsTracker from '@/components/SavingsTracker';
import SOSModal from '@/components/SOSModal';
import NavMenu from '@/components/NavMenu';
import { getDayIndex, isChallengeComplete } from '@/lib/storage';

export default function DashboardPage() {
  const router = useRouter();
  const {
    state,
    isLoaded,
    streak,
    totalSavedInChallenge,
    updateDayStatus,
    cycleDayStatus,
    addSavedPurchase,
    deleteSavedPurchase,
    endChallenge,
  } = useChallenge();

  const [showSOS, setShowSOS] = useState(false);
  const [activeTab, setActiveTab] = useState<'calendar' | 'savings'>('calendar');
  const [openSavingsAfterSOS, setOpenSavingsAfterSOS] = useState(false);

  const handleSOSLogSaved = () => {
    setActiveTab('savings');
    setOpenSavingsAfterSOS(true);
  };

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

  const challenge = state.currentChallenge;
  const dayIndex = getDayIndex(challenge);
  const isComplete = isChallengeComplete(challenge);
  const progress = Math.min(((dayIndex + 1) / challenge.duration) * 100, 100);
  const todayStatus = dayIndex >= 0 && dayIndex < challenge.days.length
    ? challenge.days[dayIndex].status
    : null;
  const isTodayUnmarked = todayStatus === 'future';

  return (
    <main className="min-h-screen pb-36 relative">
      {/* Header - minimal */}
      <header className="px-6 py-6">
        <div className="flex items-center justify-between max-w-xl mx-auto">
          <NavMenu />

          <div className="text-center">
            <h1 className="heading-display text-lg">
              <span className="text-[var(--cream)]">Spend</span>
              <span className="text-warm-gradient">Zero</span>
            </h1>
            <p className="text-[var(--stone-500)] text-xs">{challenge.duration}-Day Journey</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/stats')}
            className="w-10 h-10 rounded-full border border-[var(--stone-700)] flex items-center justify-center text-[var(--stone-400)] hover:text-[var(--cream)] hover:border-[var(--stone-500)] transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12V6M7 12V2M12 12V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.button>
        </div>
      </header>

      <div className="px-6 max-w-xl mx-auto">
        {/* Progress indicator - editorial style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex justify-between items-baseline mb-3">
            <span className="text-[var(--stone-500)] text-sm">
              Day {Math.min(dayIndex + 1, challenge.duration)}
            </span>
            <span className="number-display text-[var(--coral)] text-sm">
              {Math.round(progress)}% complete
            </span>
          </div>
          <div className="h-[3px] bg-[var(--ink-elevated)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, var(--coral) 0%, var(--amber) 100%)',
              }}
            />
          </div>
        </motion.div>

        {/* Streak counter - hero element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-12"
        >
          <StreakCounter streak={streak} totalDays={challenge.duration} />
        </motion.div>

        {/* Quick stats - asymmetric layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          <div className="card-editorial rounded-2xl p-4 text-center">
            <p className="number-display text-2xl text-warm-gradient">
              ${totalSavedInChallenge.toFixed(0)}
            </p>
            <p className="text-[var(--stone-500)] text-[10px] uppercase tracking-wider mt-1">Saved</p>
          </div>
          <div className="card-editorial rounded-2xl p-4 text-center">
            <p className="number-display text-2xl text-[var(--cream)]">
              {challenge.savedPurchases.length}
            </p>
            <p className="text-[var(--stone-500)] text-[10px] uppercase tracking-wider mt-1">Impulses</p>
          </div>
          <div className="card-editorial rounded-2xl p-4 text-center">
            <p className="number-display text-2xl text-[var(--cream)]">
              {challenge.days.filter(d => d.status === 'no-spend').length}
            </p>
            <p className="text-[var(--stone-500)] text-[10px] uppercase tracking-wider mt-1">No-Spend</p>
          </div>
        </motion.div>

        {/* Today prompt */}
        <AnimatePresence>
          {isTodayUnmarked && dayIndex >= 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="card-elevated rounded-3xl p-6">
                <p className="font-editorial italic text-[var(--stone-300)] text-center mb-5">
                  How was today?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'No Spend', icon: '✓', bg: 'bg-gradient-to-br from-[var(--coral)] to-[var(--coral-deep)]', status: 'no-spend' as const },
                    { label: 'Spent', icon: '×', bg: 'bg-gradient-to-br from-[var(--stone-600)] to-[var(--stone-700)]', status: 'spent' as const },
                  ].map((option) => (
                    <motion.button
                      key={option.label}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => updateDayStatus(dayIndex, option.status)}
                      className={`py-5 px-4 rounded-2xl ${option.bg} text-[var(--ink)] font-medium flex items-center justify-center gap-2 shadow-lg`}
                    >
                      <span className="text-xl">{option.icon}</span>
                      <span className="text-sm">{option.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex gap-1 p-1 rounded-full border border-[var(--stone-700)]">
            {[
              { id: 'calendar', label: 'Calendar' },
              { id: 'savings', label: 'Savings' },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'calendar' | 'savings')}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[var(--coral)] text-[var(--ink)]'
                    : 'text-[var(--stone-400)] hover:text-[var(--cream)]'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 'calendar' ? (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="card-elevated rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-editorial text-xl text-[var(--cream)]">Your Journey</h3>
                <span className="text-[var(--stone-500)] text-xs italic">Tap to change</span>
              </div>
              <CalendarGrid days={challenge.days} onDayClick={cycleDayStatus} />
            </motion.div>
          ) : (
            <motion.div
              key="savings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <SavingsTracker
                savedPurchases={challenge.savedPurchases}
                totalSaved={totalSavedInChallenge}
                onAddPurchase={addSavedPurchase}
                onDeletePurchase={deleteSavedPurchase}
                autoOpen={openSavingsAfterSOS}
                onAutoOpenHandled={() => setOpenSavingsAfterSOS(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* SOS Button - physical feel */}
      <div
        className="fixed bottom-0 left-0 right-0 pb-8 pt-6 px-6 pointer-events-none z-30"
        style={{
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
          background: 'linear-gradient(to top, var(--ink) 0%, transparent 100%)',
        }}
      >
        <motion.button
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSOS(true)}
          className="pointer-events-auto mx-auto btn-sos flex items-center gap-3"
        >
          <span className="text-xl">🆘</span>
          <span className="font-medium">Impulse SOS</span>
        </motion.button>
      </div>

      {/* SOS Modal */}
      <SOSModal
        isOpen={showSOS}
        onClose={() => setShowSOS(false)}
        onLogSaved={handleSOSLogSaved}
      />

      {/* Challenge complete modal */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="w-full max-w-sm card-elevated rounded-3xl p-8 text-center"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="text-6xl block mb-6"
              >
                🎉
              </motion.span>
              <h2 className="heading-display text-3xl text-[var(--cream)] mb-3">Journey Complete</h2>
              <p className="text-[var(--stone-400)] mb-8">
                You finished with a <span className="text-[var(--coral)]">{streak}-day streak</span> and saved{' '}
                <span className="text-[var(--coral)]">${totalSavedInChallenge.toFixed(2)}</span>
              </p>
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/stats')}
                  className="flex-1 btn-ghost"
                >
                  View Stats
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    endChallenge();
                    router.push('/setup');
                  }}
                  className="flex-1 btn-coral"
                >
                  New Journey
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
