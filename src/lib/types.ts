export type DayStatus = 'no-spend' | 'spent' | 'future';

export interface ChallengeDay {
  date: string;
  status: DayStatus;
}

export interface SavedPurchase {
  id: string;
  category: string;
  amount: number;
  description?: string;
  timestamp: number;
}

export interface Challenge {
  id: string;
  duration: 7 | 14 | 30 | 60;
  startDate: string;
  days: ChallengeDay[];
  savedPurchases: SavedPurchase[];
  isActive: boolean;
  createdAt: number;
}

export interface AppState {
  currentChallenge: Challenge | null;
  completedChallenges: Challenge[];
  totalSaved: number;
}

export const PRESET_CATEGORIES = [
  { id: 'coffee', label: 'Coffee', icon: '☕', defaultAmount: 6 },
  { id: 'amazon', label: 'Amazon', icon: '📦', defaultAmount: 35 },
  { id: 'doordash', label: 'DoorDash', icon: '🍔', defaultAmount: 28 },
  { id: 'uber', label: 'Uber/Lyft', icon: '🚗', defaultAmount: 22 },
  { id: 'drinks', label: 'Drinks', icon: '🍺', defaultAmount: 15 },
  { id: 'snacks', label: 'Snacks', icon: '🍫', defaultAmount: 8 },
  { id: 'subscriptions', label: 'Subscription', icon: '📱', defaultAmount: 15 },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', defaultAmount: 50 },
  { id: 'other', label: 'Other', icon: '💸', defaultAmount: 20 },
] as const;

export const SOS_QUESTIONS = [
  {
    id: 1,
    question: "Will this purchase matter in 30 days?",
    subtext: "Think about the last 10 impulse purchases you made. How many do you still use or think about?",
  },
  {
    id: 2,
    question: "Are you buying this to change how you feel?",
    subtext: "Shopping to escape boredom, stress, or sadness gives temporary relief but doesn't solve the underlying issue.",
  },
  {
    id: 3,
    question: "Would you buy this if no one could see it?",
    subtext: "Sometimes we buy things to impress others or fit in. Is this purchase truly for you?",
  },
  {
    id: 4,
    question: "Have you compared this to hours of your work?",
    subtext: "Calculate: How many hours of work does this cost after taxes? Is it worth that time?",
  },
  {
    id: 5,
    question: "Can you wait 24 hours before deciding?",
    subtext: "The 24-hour rule: If you still want it tomorrow with the same intensity, it might be worth it. Most urges fade.",
  },
] as const;
