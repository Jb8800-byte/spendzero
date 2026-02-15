'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SOS_QUESTIONS } from '@/lib/types';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogSaved?: () => void;
}

export default function SOSModal({ isOpen, onClose, onLogSaved }: SOSModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentStep < SOS_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(SOS_QUESTIONS.length);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleLogAndClose = () => {
    handleReset();
    onClose();
    if (onLogSaved) {
      setTimeout(() => onLogSaved(), 300);
    }
  };

  const noCount = answers.filter(a => a === false).length;
  const yesCount = answers.filter(a => a === true).length;
  const resistedUrge = noCount >= 3;

  const questionIcons = ['🤔', '💭', '👀', '⏰', '⏳'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[var(--ink)]/98 backdrop-blur-xl z-[70] flex items-center justify-center p-6"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-md card-elevated rounded-3xl p-8 max-h-[90vh] overflow-y-auto relative"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#ef6b4a] to-[#d94a2b] flex items-center justify-center">
                  <span className="text-2xl">🆘</span>
                </div>
                <div>
                  <h2 className="font-editorial text-xl text-[var(--cream)]">Impulse Check</h2>
                  <p className="text-[var(--stone-500)] text-sm">Before you buy...</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="w-10 h-10 rounded-full border border-[var(--stone-700)] flex items-center justify-center text-[var(--stone-500)] hover:text-[var(--cream)] hover:border-[var(--stone-500)] transition-all"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1l10 10M1 11L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.button>
            </div>

            {/* Progress */}
            <div className="flex gap-2 mb-10">
              {SOS_QUESTIONS.map((_, i) => (
                <motion.div
                  key={i}
                  className="h-1 flex-1 rounded-full overflow-hidden bg-[var(--ink-elevated)]"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: i < currentStep ? '100%' : i === currentStep ? '50%' : '0%',
                      backgroundColor: i < currentStep
                        ? answers[i] ? 'var(--stone-500)' : 'var(--coral)'
                        : 'var(--stone-600)'
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  />
                </motion.div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {currentStep < SOS_QUESTIONS.length ? (
                <motion.div
                  key={currentStep}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -30, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-center mb-10">
                    <motion.span
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', damping: 15 }}
                      className="text-6xl mb-6 block"
                    >
                      {questionIcons[currentStep]}
                    </motion.span>
                    <h3 className="font-editorial text-2xl text-[var(--cream)] mb-4 leading-tight">
                      {SOS_QUESTIONS[currentStep].question}
                    </h3>
                    <p className="text-[var(--stone-400)] text-sm leading-relaxed">
                      {SOS_QUESTIONS[currentStep].subtext}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleAnswer(false)}
                      className="flex-1 py-5 rounded-2xl border-2 border-[var(--coral)] text-[var(--coral)] font-medium transition-all hover:bg-[var(--coral)]/10"
                    >
                      No
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleAnswer(true)}
                      className="flex-1 py-5 rounded-2xl border-2 border-[var(--stone-600)] text-[var(--stone-400)] font-medium transition-all hover:border-[var(--stone-500)] hover:text-[var(--cream)]"
                    >
                      Yes
                    </motion.button>
                  </div>

                  <p className="text-center text-[var(--stone-600)] text-xs mt-6 uppercase tracking-wider">
                    Question {currentStep + 1} of {SOS_QUESTIONS.length}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center"
                >
                  {resistedUrge ? (
                    <>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="relative inline-block mb-6"
                      >
                        <div className="absolute inset-0 blur-2xl bg-[var(--coral)] opacity-30 scale-150" />
                        <span className="text-7xl relative block">🎉</span>
                      </motion.div>
                      <h3 className="font-editorial text-3xl text-[var(--coral)] mb-4">
                        Well done
                      </h3>
                      <p className="text-[var(--stone-400)] mb-8 leading-relaxed">
                        You answered &quot;No&quot; to {noCount} questions. This probably isn&apos;t a necessary purchase.
                        Your future self thanks you.
                      </p>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className="relative inline-block mb-6"
                      >
                        <div className="absolute inset-0 blur-2xl bg-[var(--amber)] opacity-20 scale-150" />
                        <span className="text-7xl relative block">⏰</span>
                      </motion.div>
                      <h3 className="font-editorial text-3xl text-[var(--amber)] mb-4">
                        Sleep on it
                      </h3>
                      <p className="text-[var(--stone-400)] mb-8 leading-relaxed">
                        You seem attached to this purchase. Wait 24 hours before deciding.
                        If you still want it tomorrow, revisit this decision.
                      </p>
                    </>
                  )}

                  <div className="card-editorial rounded-2xl p-6 mb-8">
                    <div className="flex justify-center gap-12">
                      <div className="text-center">
                        <p className="number-display text-4xl text-[var(--coral)]">{noCount}</p>
                        <p className="text-xs text-[var(--stone-500)] uppercase tracking-wider mt-1">&quot;No&quot;</p>
                      </div>
                      <div className="w-px bg-[var(--stone-700)]" />
                      <div className="text-center">
                        <p className="number-display text-4xl text-[var(--stone-500)]">{yesCount}</p>
                        <p className="text-xs text-[var(--stone-500)] uppercase tracking-wider mt-1">&quot;Yes&quot;</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {onLogSaved && resistedUrge && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleLogAndClose}
                        className="btn-coral w-full flex items-center justify-center gap-2"
                      >
                        <span>💰</span>
                        <span>Log What I Saved</span>
                      </motion.button>
                    )}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleReset}
                        className="flex-1 btn-ghost"
                      >
                        Try Again
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleClose}
                        className={resistedUrge && onLogSaved ? 'flex-1 btn-ghost' : 'flex-1 btn-coral'}
                      >
                        {resistedUrge ? 'Done' : "I'll Wait"}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
