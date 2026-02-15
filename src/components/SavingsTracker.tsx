'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRESET_CATEGORIES, SavedPurchase } from '@/lib/types';

interface SavingsTrackerProps {
  savedPurchases: SavedPurchase[];
  totalSaved: number;
  onAddPurchase: (purchase: { category: string; amount: number; description?: string }) => void;
  onDeletePurchase?: (id: string) => void;
  autoOpen?: boolean;
  onAutoOpenHandled?: () => void;
}

export default function SavingsTracker({
  savedPurchases,
  totalSaved,
  onAddPurchase,
  onDeletePurchase,
  autoOpen,
  onAutoOpenHandled
}: SavingsTrackerProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (autoOpen) {
      setIsOpen(true);
      onAutoOpenHandled?.();
    }
  }, [autoOpen, onAutoOpenHandled]);

  const [showHistory, setShowHistory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const category = PRESET_CATEGORIES.find(c => c.id === categoryId);
    if (category) {
      setCustomAmount(category.defaultAmount.toString());
    }
  };

  const handleAdd = () => {
    if (!selectedCategory || !customAmount) return;

    onAddPurchase({
      category: selectedCategory,
      amount: parseFloat(customAmount),
      description: description || undefined,
    });

    setSelectedCategory(null);
    setCustomAmount('');
    setDescription('');
    setIsOpen(false);
  };

  const getCategoryStats = () => {
    const stats: Record<string, { count: number; total: number }> = {};
    savedPurchases.forEach(p => {
      if (!stats[p.category]) {
        stats[p.category] = { count: 0, total: 0 };
      }
      stats[p.category].count++;
      stats[p.category].total += p.amount;
    });
    return stats;
  };

  const categoryStats = getCategoryStats();
  const sortedPurchases = [...savedPurchases].sort((a, b) => b.timestamp - a.timestamp);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="card-elevated rounded-3xl p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-editorial text-xl text-[var(--cream)] mb-1">Impulse Savings</h3>
          <p className="text-[var(--stone-500)] text-sm">Purchases you resisted</p>
        </div>
        <div className="text-right">
          <motion.p
            key={totalSaved}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="number-display text-3xl text-warm-gradient"
          >
            ${totalSaved.toFixed(2)}
          </motion.p>
          <p className="text-[var(--stone-500)] text-xs">{savedPurchases.length} blocked</p>
        </div>
      </div>

      {/* Category breakdown */}
      {Object.keys(categoryStats).length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-6">
          {Object.entries(categoryStats).slice(0, 3).map(([catId, stats]) => {
            const category = PRESET_CATEGORIES.find(c => c.id === catId);
            return (
              <div
                key={catId}
                className="card-editorial rounded-xl p-3 text-center"
              >
                <span className="text-xl block mb-1">{category?.icon}</span>
                <p className="text-[10px] text-[var(--stone-500)] truncate uppercase tracking-wider">{category?.label}</p>
                <p className="text-sm font-medium text-[var(--coral)] number-display">${stats.total.toFixed(0)}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Recent purchases */}
      {savedPurchases.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => setShowHistory(true)}
            className="w-full text-left"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[var(--stone-500)] uppercase tracking-wider">Recent</span>
              <span className="text-xs text-[var(--coral)]">View all</span>
            </div>
            <div className="space-y-2">
              {sortedPurchases.slice(0, 2).map(purchase => {
                const category = PRESET_CATEGORIES.find(c => c.id === purchase.category);
                return (
                  <motion.div
                    key={purchase.id}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 card-editorial rounded-xl px-4 py-3"
                  >
                    <span className="text-lg">{category?.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--cream)] truncate font-medium">
                        {purchase.description || category?.label}
                      </p>
                      <p className="text-xs text-[var(--stone-600)]">{formatDate(purchase.timestamp)}</p>
                    </div>
                    <span className="text-sm font-medium text-[var(--coral)] number-display">
                      +${purchase.amount.toFixed(0)}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </button>
        </div>
      )}

      {/* Add button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="w-full btn-ghost flex items-center justify-center gap-2"
      >
        <span className="text-[var(--coral)]">+</span>
        <span>Log Avoided Purchase</span>
      </motion.button>

      {/* Add Purchase Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-[60] flex items-end justify-center"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg bg-[var(--ink-light)] border-t border-[var(--stone-800)] rounded-t-3xl p-6 pb-8 max-h-[85vh] overflow-y-auto"
            >
              <div className="w-12 h-1 bg-[var(--stone-700)] rounded-full mx-auto mb-6" />

              <h3 className="font-editorial text-2xl text-[var(--cream)] mb-2 text-center">What did you resist?</h3>
              <p className="text-[var(--stone-500)] text-sm text-center mb-6">Log the purchase you avoided</p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {PRESET_CATEGORIES.map(category => (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCategorySelect(category.id)}
                    className={`
                      flex flex-col items-center p-4 rounded-2xl border transition-all duration-300
                      ${selectedCategory === category.id
                        ? 'bg-[var(--coral)]/10 border-[var(--coral)]/50'
                        : 'card-editorial border-[var(--stone-800)] hover:border-[var(--stone-600)]'
                      }
                    `}
                  >
                    <span className="text-2xl mb-2">{category.icon}</span>
                    <span className={`text-xs font-medium ${
                      selectedCategory === category.id ? 'text-[var(--coral)]' : 'text-[var(--stone-400)]'
                    }`}>{category.label}</span>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {selectedCategory && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div>
                      <label className="text-sm text-[var(--stone-400)] mb-2 block">Amount saved</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--stone-500)] text-lg">$</span>
                        <input
                          type="number"
                          inputMode="decimal"
                          value={customAmount}
                          onChange={e => setCustomAmount(e.target.value)}
                          className="input-editorial w-full pl-8 text-xl font-medium number-display"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-[var(--stone-400)] mb-2 block">Note (optional)</label>
                      <input
                        type="text"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="input-editorial w-full"
                        placeholder="What was it?"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAdd}
                      className="btn-coral w-full"
                    >
                      Add to Savings
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History Modal */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[var(--ink)]/95 backdrop-blur-xl z-[60] flex items-end justify-center"
            onClick={() => setShowHistory(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg bg-[var(--ink-light)] border-t border-[var(--stone-800)] rounded-t-3xl p-6 pb-8 max-h-[85vh] flex flex-col"
            >
              <div className="w-12 h-1 bg-[var(--stone-700)] rounded-full mx-auto mb-6" />

              <div className="flex items-center justify-between mb-6">
                <h3 className="font-editorial text-2xl text-[var(--cream)]">Savings History</h3>
                <span className="text-[var(--coral)] font-medium number-display">${totalSaved.toFixed(2)}</span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 hide-scrollbar">
                {sortedPurchases.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-5xl block mb-4 opacity-50">💸</span>
                    <p className="text-[var(--stone-500)]">No avoided purchases yet</p>
                    <p className="text-[var(--stone-600)] text-sm mt-1 italic">Start logging impulses you resist</p>
                  </div>
                ) : (
                  sortedPurchases.map((purchase, index) => {
                    const category = PRESET_CATEGORIES.find(c => c.id === purchase.category);
                    return (
                      <motion.div
                        key={purchase.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        layout
                        className="flex items-center gap-4 card-editorial rounded-2xl px-4 py-4"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[var(--ink-elevated)] flex items-center justify-center">
                          <span className="text-2xl">{category?.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--cream)] font-medium truncate">
                            {purchase.description || category?.label}
                          </p>
                          <p className="text-xs text-[var(--stone-600)]">{formatDate(purchase.timestamp)}</p>
                        </div>
                        <span className="text-lg font-medium text-[var(--coral)] number-display">
                          +${purchase.amount.toFixed(2)}
                        </span>
                        {onDeletePurchase && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onDeletePurchase(purchase.id)}
                            className="w-8 h-8 rounded-full bg-[var(--ink-elevated)] flex items-center justify-center text-[var(--stone-500)] hover:text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                              <path d="M1 1l8 8M1 9l8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          </motion.button>
                        )}
                      </motion.div>
                    );
                  })
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowHistory(false)}
                className="mt-6 btn-ghost w-full"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
