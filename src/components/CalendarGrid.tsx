'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChallengeDay, DayStatus } from '@/lib/types';
import { parseLocalDate } from '@/lib/storage';

interface CalendarGridProps {
  days: ChallengeDay[];
  onDayClick: (index: number) => void;
  compact?: boolean;
}

const statusConfig: Record<DayStatus, { className: string; icon: string }> = {
  'no-spend': {
    className: 'status-success',
    icon: '✓',
  },
  'spent': {
    className: 'status-fail',
    icon: '×',
  },
  'future': {
    className: 'status-future',
    icon: '',
  },
};

export default function CalendarGrid({ days, onDayClick, compact = false }: CalendarGridProps) {
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleDayClick = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const dayDate = parseLocalDate(days[index].date);
    if (dayDate > today) return;

    setPressedIndex(index);
    onDayClick(index);

    // Haptic feedback
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }

    setTimeout(() => setPressedIndex(null), 300);
  };

  const isLongChallenge = days.length > 14;

  return (
    <div className="w-full">
      {/* Legend */}
      {!compact && (
        <div className="flex justify-center gap-8 mb-8">
          {[
            { color: 'bg-[var(--coral)]', label: 'No Spend' },
            { color: 'bg-[var(--stone-600)]', label: 'Spent' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="text-[var(--stone-500)] text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Sculptural calendar grid */}
      <div className={`${isLongChallenge && !compact ? 'max-h-[320px] overflow-y-auto hide-scrollbar' : ''}`}>
        <div className={`grid gap-2 ${compact ? 'grid-cols-7 gap-1' : 'grid-cols-7'}`}>
          {days.map((day, index) => {
            const dayDate = parseLocalDate(day.date);
            const isToday = dayDate.getTime() === today.getTime();
            const isFuture = dayDate > today;
            // Future days should always display as future, regardless of stored status
            const displayStatus = isFuture ? 'future' : day.status;
            const config = statusConfig[displayStatus];
            const dayNumber = dayDate.getDate();
            const isActive = !isFuture;

            return (
              <motion.button
                key={day.date}
                onClick={(e) => isActive && handleDayClick(index, e)}
                disabled={isFuture}
                whileHover={isActive ? { scale: 1.08, y: -3 } : {}}
                whileTap={isActive ? { scale: 0.95 } : {}}
                animate={pressedIndex === index ? { scale: [1, 0.92, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
                className={`
                  calendar-day ${config.className}
                  ${compact ? 'w-8 h-8 rounded-lg' : 'rounded-2xl'}
                  ${isFuture ? 'opacity-40' : ''}
                  ${isToday ? 'ring-2 ring-[var(--coral)] ring-offset-2 ring-offset-[var(--ink)]' : ''}
                  ${isActive ? 'cursor-pointer' : 'cursor-not-allowed'}
                  flex flex-col items-center justify-center
                `}
              >
                {/* Weekday - only in full mode */}
                {!compact && (
                  <span className={`text-[8px] uppercase tracking-wider font-medium ${
                    displayStatus === 'future' ? 'text-[var(--stone-600)]' : 'text-white/60'
                  }`}>
                    {dayDate.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2)}
                  </span>
                )}

                {/* Day number or icon */}
                <span className={`
                  font-medium leading-none
                  ${compact ? 'text-[10px]' : isLongChallenge ? 'text-sm' : 'text-base'}
                  ${displayStatus === 'future' ? 'text-[var(--stone-600)]' :
                    displayStatus === 'spent' ? 'text-[var(--stone-300)]' : 'text-[var(--ink)]'}
                `}>
                  {compact && displayStatus !== 'future' ? config.icon : dayNumber}
                </span>

                {/* Status icon - only in full mode */}
                {!compact && displayStatus !== 'future' && (
                  <span className={`text-xs leading-none mt-0.5 ${
                    displayStatus === 'spent' ? 'text-[var(--stone-300)]' : 'text-[var(--ink)]'
                  }`}>
                    {config.icon}
                  </span>
                )}

                {/* Today badge */}
                {isToday && !compact && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[var(--coral)] text-[var(--ink)] text-[6px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                  >
                    Today
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Scroll hint */}
      {!compact && isLongChallenge && (
        <div className="mt-4 text-center">
          <span className="text-[var(--stone-600)] text-xs italic">
            Scroll to see more days
          </span>
        </div>
      )}
    </div>
  );
}
