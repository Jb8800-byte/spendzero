'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { getAppState } from '@/lib/storage';

const menuItems = [
  { path: '/', label: 'Home', requiresChallenge: false },
  { path: '/dashboard', label: 'Dashboard', requiresChallenge: true },
  { path: '/stats', label: 'Stats & Share', requiresChallenge: true },
  { path: '/settings', label: 'Settings', requiresChallenge: false },
];

export default function NavMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasActiveChallenge, setHasActiveChallenge] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const state = getAppState();
    setHasActiveChallenge(!!state.currentChallenge);
  }, []);

  const handleNavigate = (path: string) => {
    setIsOpen(false);
    setTimeout(() => router.push(path), 150);
  };

  const availableItems = menuItems.filter(
    item => !item.requiresChallenge || hasActiveChallenge
  );

  return (
    <>
      {/* Menu trigger - minimal */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="w-10 h-10 rounded-full border border-[var(--stone-700)] flex items-center justify-center text-[var(--stone-400)] hover:text-[var(--cream)] hover:border-[var(--stone-500)] transition-all duration-300"
        aria-label="Open menu"
      >
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <path
            d="M0 1h14M0 5h14M0 9h14"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </motion.button>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-[100]"
            />

            {/* Menu content - asymmetric layout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[101] flex flex-col justify-center px-8 sm:px-16"
            >
              {/* Close button */}
              <motion.button
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full border border-[var(--stone-600)] flex items-center justify-center text-[var(--stone-400)] hover:text-[var(--cream)] hover:border-[var(--coral)] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l12 12M1 13L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.button>

              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-12"
              >
                <span className="heading-display text-2xl">
                  <span className="text-[var(--cream)]">Spend</span>
                  <span className="text-warm-gradient">Zero</span>
                </span>
              </motion.div>

              {/* Nav items - large editorial style */}
              <nav className="space-y-2">
                {availableItems.map((item, index) => (
                  <motion.button
                    key={item.path}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.4 }}
                    onClick={() => handleNavigate(item.path)}
                    className={`block text-left w-full group py-3`}
                  >
                    <span className={`heading-display text-4xl sm:text-5xl transition-colors duration-300 ${
                      pathname === item.path
                        ? 'text-[var(--coral)]'
                        : 'text-[var(--stone-400)] group-hover:text-[var(--cream)]'
                    }`}>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-16"
              >
                {hasActiveChallenge ? (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--coral)]/30 bg-[var(--coral)]/5">
                    <div className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
                    <span className="text-[var(--coral)] text-sm">Challenge Active</span>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigate('/setup')}
                    className="btn-coral text-sm"
                  >
                    Start Challenge
                  </motion.button>
                )}
              </motion.div>

              {/* Footer */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 text-[var(--stone-600)] text-xs"
              >
                Data stored locally on device
              </motion.p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
