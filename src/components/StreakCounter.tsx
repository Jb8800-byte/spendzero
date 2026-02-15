'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface StreakCounterProps {
  streak: number;
  totalDays: number;
}

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValue = useRef(0);

  useEffect(() => {
    const duration = 1200;
    const startTime = Date.now();
    const startValue = prevValue.current;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
      const current = Math.floor(startValue + (value - startValue) * eased);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        prevValue.current = value;
      }
    };

    animate();
  }, [value]);

  return <>{displayValue}</>;
}

export default function StreakCounter({ streak, totalDays }: StreakCounterProps) {
  const percentage = totalDays > 0 ? Math.min((streak / totalDays) * 100, 100) : 0;
  const circumference = 2 * Math.PI * 120;

  const springProgress = useSpring(0, { damping: 40, stiffness: 80 });
  const strokeDashoffset = useTransform(
    springProgress,
    [0, 100],
    [circumference, 0]
  );

  useEffect(() => {
    springProgress.set(percentage);
  }, [percentage, springProgress]);

  const getMessage = () => {
    if (streak === 0) return "Ready to begin";
    if (streak === 1) return "The journey starts";
    if (streak < 3) return "Building momentum";
    if (streak < 7) return "Finding your rhythm";
    if (streak < 14) return "Truly committed";
    if (streak < 30) return "Remarkable discipline";
    return "A true master";
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Sculptural ring */}
      <div className="relative w-56 h-56 sm:w-64 sm:h-64">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-30"
          style={{
            background: `radial-gradient(circle, var(--coral) 0%, transparent 70%)`,
          }}
        />

        {/* SVG Ring */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 260 260">
          {/* Background track */}
          <circle
            cx="130"
            cy="130"
            r="120"
            fill="none"
            stroke="var(--ink-elevated)"
            strokeWidth="4"
          />

          {/* Progress ring */}
          <motion.circle
            cx="130"
            cy="130"
            r="120"
            fill="none"
            stroke="url(#warmGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{ strokeDashoffset }}
          />

          {/* Inner decorative ring */}
          <circle
            cx="130"
            cy="130"
            r="100"
            fill="none"
            stroke="var(--stone-800)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          <defs>
            <linearGradient id="warmGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--coral)" />
              <stop offset="50%" stopColor="var(--amber)" />
              <stop offset="100%" stopColor="var(--coral-soft)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            key={streak}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="text-center"
          >
            <div className="number-hero text-7xl sm:text-8xl text-warm-gradient">
              <AnimatedNumber value={streak} />
            </div>
            <p className="text-[var(--stone-500)] text-xs uppercase tracking-[0.2em] mt-1">
              Day Streak
            </p>
          </motion.div>
        </div>
      </div>

      {/* Message */}
      <motion.p
        key={getMessage()}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="font-editorial italic text-[var(--stone-400)] text-lg mt-6"
      >
        {getMessage()}
      </motion.p>
    </div>
  );
}
