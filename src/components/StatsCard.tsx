'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Challenge } from '@/lib/types';
import { calculateStreak, calculateTotalSaved, getSuccessRate } from '@/lib/storage';
import CalendarGrid from './CalendarGrid';

interface StatsCardProps {
  challenge: Challenge;
}

export default function StatsCard({ challenge }: StatsCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareError, setShareError] = useState(false);

  const streak = calculateStreak(challenge.days);
  const totalSaved = calculateTotalSaved(challenge.savedPurchases);
  const successRate = getSuccessRate(challenge.days);
  const impulsesBlocked = challenge.savedPurchases.length;

  const handleShare = async () => {
    setIsSharing(true);
    setShareError(false);

    try {
      const { toPng } = await import('html-to-image');

      if (cardRef.current) {
        const dataUrl = await toPng(cardRef.current, {
          quality: 1,
          pixelRatio: 3,
          backgroundColor: '#0d0c0b',
          style: {
            transform: 'scale(1)',
          },
        });

        if (navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
          try {
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], 'spendzero-stats.png', { type: 'image/png' });
            await navigator.share({
              files: [file],
              title: 'My SpendZero Progress',
              text: `${streak} day streak! Saved $${totalSaved.toFixed(2)} by blocking ${impulsesBlocked} impulse purchases.`,
            });
          } catch {
            downloadImage(dataUrl);
          }
        } else {
          downloadImage(dataUrl);
        }
      }
    } catch (err) {
      console.error('Failed to share:', err);
      setShareError(true);
    } finally {
      setIsSharing(false);
    }
  };

  const downloadImage = (dataUrl: string) => {
    const link = document.createElement('a');
    link.download = `spendzero-${streak}day-streak.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyStats = async () => {
    const text = `✦ ${streak} Day Streak
◆ $${totalSaved.toFixed(2)} Saved
◇ ${impulsesBlocked} Impulses Blocked
○ ${successRate}% Success Rate

Track your no-spend journey: SPENDZERO.net`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Portfolio-worthy shareable card */}
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-3xl p-8"
        style={{
          background: 'linear-gradient(145deg, #0d0c0b 0%, #1a1918 50%, #0d0c0b 100%)',
        }}
      >
        {/* Warm accent gradient */}
        <div
          className="absolute top-0 right-0 w-[60%] h-[60%] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at top right, rgba(224, 122, 95, 0.15) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[40%] h-[40%] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at bottom left, rgba(233, 196, 106, 0.08) 0%, transparent 60%)',
          }}
        />

        {/* Content */}
        <div className="relative">
          {/* Header - editorial style */}
          <div className="flex items-start justify-between mb-10">
            <div>
              <p className="text-[var(--stone-500)] text-xs uppercase tracking-[0.2em] mb-1">No-Spend Journey</p>
              <h2 className="font-editorial text-2xl text-[var(--cream)]">{challenge.duration} Days</h2>
            </div>
            <div className="text-right">
              <span className="heading-display text-lg">
                <span className="text-[var(--cream)]">Spend</span>
                <span className="text-warm-gradient">Zero</span>
              </span>
            </div>
          </div>

          {/* Hero stat - asymmetric */}
          <div className="mb-10">
            <p className="number-hero text-8xl sm:text-9xl text-warm-gradient leading-none">{streak}</p>
            <p className="text-[var(--stone-500)] text-sm uppercase tracking-[0.15em] mt-2">Day Streak</p>
          </div>

          {/* Secondary stats - clean grid */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div>
              <p className="number-display text-3xl text-[var(--cream)]">${totalSaved.toFixed(0)}</p>
              <p className="text-[var(--stone-600)] text-xs uppercase tracking-wider mt-1">Saved</p>
            </div>
            <div>
              <p className="number-display text-3xl text-[var(--cream)]">{impulsesBlocked}</p>
              <p className="text-[var(--stone-600)] text-xs uppercase tracking-wider mt-1">Blocked</p>
            </div>
            <div>
              <p className="number-display text-3xl text-[var(--cream)]">{successRate}%</p>
              <p className="text-[var(--stone-600)] text-xs uppercase tracking-wider mt-1">Success</p>
            </div>
          </div>

          {/* Mini calendar - sculptural */}
          <div className="card-editorial rounded-2xl p-4 mb-8">
            <CalendarGrid days={challenge.days} onDayClick={() => {}} compact />
          </div>

          {/* Watermark - editorial */}
          <div className="flex items-center justify-between">
            <div className="divider-warm flex-1" />
            <span className="text-[var(--stone-600)] text-xs uppercase tracking-[0.3em] px-4">SPENDZERO.net</span>
            <div className="divider-warm flex-1" />
          </div>
        </div>
      </div>

      {/* Share buttons */}
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopyStats}
          className="flex-1 btn-ghost flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <span className="text-[var(--coral)]">✓</span>
              <span className="text-[var(--coral)]">Copied</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-60">
                <rect x="4" y="4" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.25"/>
                <path d="M2 10V2a1 1 0 011-1h8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
              </svg>
              <span>Copy Stats</span>
            </>
          )}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleShare}
          disabled={isSharing}
          className="flex-1 btn-coral flex items-center justify-center gap-2"
        >
          {isSharing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
              />
              <span>Creating...</span>
            </>
          ) : shareError ? (
            <>
              <span>Try Again</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-80">
                <path d="M7 2v7M3 6l4-4 4 4M2 12h10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Share Image</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Tip */}
      <p className="text-center text-[var(--stone-600)] text-xs italic">
        Share your progress and inspire others on their journey
      </p>
    </div>
  );
}
