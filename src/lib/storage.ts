import { AppState, Challenge, ChallengeDay, SavedPurchase } from './types';

const STORAGE_KEY = 'spendzero_data';

export function getAppState(): AppState {
  if (typeof window === 'undefined') {
    return { currentChallenge: null, completedChallenges: [], totalSaved: 0 };
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return { currentChallenge: null, completedChallenges: [], totalSaved: 0 };
    }
    return JSON.parse(data);
  } catch {
    return { currentChallenge: null, completedChallenges: [], totalSaved: 0 };
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function createChallenge(duration: 7 | 14 | 30 | 60): Challenge {
  const startDate = new Date();
  startDate.setHours(0, 0, 0, 0);

  const days: ChallengeDay[] = [];
  for (let i = 0; i < duration; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    days.push({
      date: formatLocalDate(date),
      status: 'future',
    });
  }

  return {
    id: crypto.randomUUID(),
    duration,
    startDate: formatLocalDate(startDate),
    days,
    savedPurchases: [],
    isActive: true,
    createdAt: Date.now(),
  };
}

export function calculateStreak(days: ChallengeDay[]): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;

  for (const day of days) {
    const dayDate = parseLocalDate(day.date);

    // Don't count future days or today if not yet marked
    if (dayDate > today) break;

    // Only count days that have been marked as no-spend
    if (day.status === 'no-spend') {
      streak++;
    } else if (day.status === 'spent') {
      streak = 0;
    }
    // 'future' status (unmarked days) don't add to streak
  }

  return streak;
}

export function calculateTotalSaved(purchases: SavedPurchase[]): number {
  return purchases.reduce((sum, p) => sum + p.amount, 0);
}

export function getDayIndex(challenge: Challenge): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = parseLocalDate(challenge.startDate);

  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

export function isChallengeComplete(challenge: Challenge): boolean {
  return getDayIndex(challenge) >= challenge.duration;
}

export function getSuccessRate(days: ChallengeDay[]): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let successful = 0;
  let total = 0;

  for (const day of days) {
    const dayDate = parseLocalDate(day.date);

    if (dayDate > today) break;

    // Only count days that have been marked (not 'future')
    if (day.status !== 'future') {
      total++;
      if (day.status === 'no-spend') {
        successful++;
      }
    }
  }

  return total > 0 ? Math.round((successful / total) * 100) : 0;
}
