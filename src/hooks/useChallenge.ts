'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppState, Challenge, DayStatus, SavedPurchase } from '@/lib/types';
import {
  getAppState,
  saveAppState,
  createChallenge,
  calculateStreak,
  calculateTotalSaved,
  getDayIndex,
  parseLocalDate,
} from '@/lib/storage';

export function useChallenge() {
  const [state, setState] = useState<AppState>({
    currentChallenge: null,
    completedChallenges: [],
    totalSaved: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadedState = getAppState();
    setState(loadedState);
    setIsLoaded(true);
  }, []);

  const updateState = useCallback((newState: AppState) => {
    setState(newState);
    saveAppState(newState);
  }, []);

  const startChallenge = useCallback((duration: 7 | 14 | 30 | 60) => {
    const challenge = createChallenge(duration);
    const newState = {
      ...state,
      currentChallenge: challenge,
    };
    updateState(newState);
    return challenge;
  }, [state, updateState]);

  const updateDayStatus = useCallback((dayIndex: number, status: DayStatus) => {
    if (!state.currentChallenge) return;

    const updatedDays = [...state.currentChallenge.days];
    updatedDays[dayIndex] = { ...updatedDays[dayIndex], status };

    const newState = {
      ...state,
      currentChallenge: {
        ...state.currentChallenge,
        days: updatedDays,
      },
    };
    updateState(newState);
  }, [state, updateState]);

  const cycleDayStatus = useCallback((dayIndex: number) => {
    if (!state.currentChallenge) return;

    const currentDay = state.currentChallenge.days[dayIndex];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dayDate = parseLocalDate(currentDay.date);

    if (dayDate > today) return;

    const statusCycle: DayStatus[] = ['no-spend', 'spent'];
    const currentIndex = statusCycle.indexOf(currentDay.status as DayStatus);
    const nextIndex = currentDay.status === 'future' ? 0 : (currentIndex + 1) % statusCycle.length;

    updateDayStatus(dayIndex, statusCycle[nextIndex]);
  }, [state, updateDayStatus]);

  const addSavedPurchase = useCallback((purchase: Omit<SavedPurchase, 'id' | 'timestamp'>) => {
    if (!state.currentChallenge) return;

    const newPurchase: SavedPurchase = {
      ...purchase,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };

    const newState = {
      ...state,
      currentChallenge: {
        ...state.currentChallenge,
        savedPurchases: [...state.currentChallenge.savedPurchases, newPurchase],
      },
      totalSaved: state.totalSaved + purchase.amount,
    };
    updateState(newState);
  }, [state, updateState]);

  const deleteSavedPurchase = useCallback((purchaseId: string) => {
    if (!state.currentChallenge) return;

    const purchase = state.currentChallenge.savedPurchases.find(p => p.id === purchaseId);
    if (!purchase) return;

    const newState = {
      ...state,
      currentChallenge: {
        ...state.currentChallenge,
        savedPurchases: state.currentChallenge.savedPurchases.filter(p => p.id !== purchaseId),
      },
      totalSaved: Math.max(0, state.totalSaved - purchase.amount),
    };
    updateState(newState);
  }, [state, updateState]);

  const endChallenge = useCallback(() => {
    if (!state.currentChallenge) return;

    const completedChallenge = {
      ...state.currentChallenge,
      isActive: false,
    };

    const newState = {
      ...state,
      currentChallenge: null,
      completedChallenges: [...state.completedChallenges, completedChallenge],
    };
    updateState(newState);
  }, [state, updateState]);

  const streak = state.currentChallenge
    ? calculateStreak(state.currentChallenge.days)
    : 0;

  const totalSavedInChallenge = state.currentChallenge
    ? calculateTotalSaved(state.currentChallenge.savedPurchases)
    : 0;

  const currentDayIndex = state.currentChallenge
    ? getDayIndex(state.currentChallenge)
    : 0;

  return {
    state,
    isLoaded,
    streak,
    totalSavedInChallenge,
    currentDayIndex,
    startChallenge,
    updateDayStatus,
    cycleDayStatus,
    addSavedPurchase,
    deleteSavedPurchase,
    endChallenge,
  };
}
