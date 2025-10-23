/**
 * G3 English localStorage utilities
 * Manages all local storage operations for the application
 */

import { Mistake, Unit } from '../types';

// Storage keys
export const STORAGE_KEYS = {
  SELECTED_UNIT: 'g3-selected-unit',
  MISTAKES: 'g3-mistakes',
  SRS: 'g3-srs',
  LETTER_TRACE_PROGRESS: 'g3-letter-trace-progress',
  LANGUAGE: 'g3-language',
  USER_PROGRESS: 'g3-user-progress',
} as const;

// SRS Box types
export type SRSBox = 0 | 1 | 2 | 3 | 4;

export interface SRSItem {
  id: string;
  type: 'word' | 'letter' | 'phrase' | 'dialogue';
  content: string;
  unitId: number;
  box: SRSBox;
  dueDate: string; // ISO date string
  lastReviewed?: string;
  reviewCount: number;
  correctCount: number;
}

export interface UserProgress {
  totalTime: number; // in minutes
  weeklyTime: number;
  weeklyAccuracy: number;
  streak: number;
  coins: number;
  lastActiveDate: string;
  completedUnits: number[];
  achievements: string[];
}

// Unit selection
export function getSelectedUnit(): number {
  if (typeof window === 'undefined') return 1; // Default to Unit 1
  const stored = localStorage.getItem(STORAGE_KEYS.SELECTED_UNIT);
  return stored ? parseInt(stored, 10) : 1;
}

export function setSelectedUnit(unitId: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SELECTED_UNIT, unitId.toString());
}

// Mistakes management
export function getMistakes(): Mistake[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.MISTAKES);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addMistake(mistake: Omit<Mistake, 'timestamp' | 'ts'>): void {
  if (typeof window === 'undefined') return;
  const mistakes = getMistakes();
  const newMistake: Mistake = {
    ...mistake,
    timestamp: new Date().toISOString(),
    ts: Date.now(),
  };
  mistakes.unshift(newMistake); // Add to beginning for chronological order
  localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(mistakes));
}

export function clearMistakes(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.MISTAKES);
}

export function removeMistake(index: number): void {
  if (typeof window === 'undefined') return;
  const mistakes = getMistakes();
  if (index >= 0 && index < mistakes.length) {
    mistakes.splice(index, 1);
    localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(mistakes));
  }
}

// SRS (Spaced Repetition System) management
export function getSRSItems(): SRSItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SRS);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addSRSItem(item: Omit<SRSItem, 'dueDate' | 'lastReviewed' | 'reviewCount' | 'correctCount'>): void {
  if (typeof window === 'undefined') return;
  const srsItems = getSRSItems();
  const newItem: SRSItem = {
    ...item,
    dueDate: new Date().toISOString(), // Start with today
    reviewCount: 0,
    correctCount: 0,
  };
  srsItems.push(newItem);
  localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(srsItems));
}

export function updateSRSItem(id: string, correct: boolean): void {
  if (typeof window === 'undefined') return;
  const srsItems = getSRSItems();
  const itemIndex = srsItems.findIndex(item => item.id === id);
  
  if (itemIndex === -1) return;
  
  const item = srsItems[itemIndex];
  item.reviewCount++;
  item.lastReviewed = new Date().toISOString();
  
  if (correct) {
    item.correctCount++;
    // Move to next box (up to box 4)
    if (item.box < 4) {
      item.box = (item.box + 1) as SRSBox;
    }
  } else {
    // Move back to box 0
    item.box = 0;
  }
  
  // Calculate next due date based on box
  const intervals = [0, 1, 3, 7, 14]; // days
  const nextDueDate = new Date();
  nextDueDate.setDate(nextDueDate.getDate() + intervals[item.box]);
  item.dueDate = nextDueDate.toISOString();
  
  localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(srsItems));
}

export function getDueTodayItems(): SRSItem[] {
  if (typeof window === 'undefined') return [];
  const today = new Date().toISOString().split('T')[0];
  return getSRSItems().filter(item => item.dueDate.split('T')[0] <= today);
}

export function clearSRSItems(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.SRS);
}

// User progress management
export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return {
      totalTime: 0,
      weeklyTime: 0,
      weeklyAccuracy: 0,
      streak: 0,
      coins: 0,
      lastActiveDate: new Date().toISOString(),
      completedUnits: [],
      achievements: [],
    };
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Fall through to default
  }
  
  return {
    totalTime: 0,
    weeklyTime: 0,
    weeklyAccuracy: 0,
    streak: 0,
    coins: 0,
    lastActiveDate: new Date().toISOString(),
    completedUnits: [],
    achievements: [],
  };
}

export function updateUserProgress(updates: Partial<UserProgress>): void {
  if (typeof window === 'undefined') return;
  const current = getUserProgress();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(updated));
}

export function addStudyTime(minutes: number): void {
  const progress = getUserProgress();
  updateUserProgress({
    totalTime: progress.totalTime + minutes,
    weeklyTime: progress.weeklyTime + minutes,
  });
}

export function addCoins(amount: number): void {
  const progress = getUserProgress();
  updateUserProgress({
    coins: progress.coins + amount,
  });
}

export function updateStreak(): void {
  const progress = getUserProgress();
  const today = new Date().toISOString().split('T')[0];
  const lastActive = progress.lastActiveDate.split('T')[0];
  
  if (lastActive === today) {
    // Already updated today
    return;
  }
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  
  if (lastActive === yesterdayStr) {
    // Consecutive day
    updateUserProgress({
      streak: progress.streak + 1,
      lastActiveDate: today,
    });
  } else {
    // Streak broken
    updateUserProgress({
      streak: 1,
      lastActiveDate: today,
    });
  }
}

// Letter trace progress (for future use)
export function getLetterTraceProgress(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LETTER_TRACE_PROGRESS);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function updateLetterTraceProgress(letter: string, completed: boolean): void {
  if (typeof window === 'undefined') return;
  const progress = getLetterTraceProgress();
  progress[letter] = completed;
  localStorage.setItem(STORAGE_KEYS.LETTER_TRACE_PROGRESS, JSON.stringify(progress));
}

// Utility functions
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}

export function exportData(): string {
  if (typeof window === 'undefined') return '';
  const data = {
    selectedUnit: getSelectedUnit(),
    mistakes: getMistakes(),
    srsItems: getSRSItems(),
    userProgress: getUserProgress(),
    letterTraceProgress: getLetterTraceProgress(),
    exportDate: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

export function importData(jsonData: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const data = JSON.parse(jsonData);
    
    if (data.selectedUnit !== undefined) {
      setSelectedUnit(data.selectedUnit);
    }
    if (data.mistakes) {
      localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(data.mistakes));
    }
    if (data.srsItems) {
      localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(data.srsItems));
    }
    if (data.userProgress) {
      localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(data.userProgress));
    }
    if (data.letterTraceProgress) {
      localStorage.setItem(STORAGE_KEYS.LETTER_TRACE_PROGRESS, JSON.stringify(data.letterTraceProgress));
    }
    
    return true;
  } catch {
    return false;
  }
}
