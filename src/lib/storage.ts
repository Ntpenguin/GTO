import type { ProgressState } from '@/types/trainer';

const STORAGE_KEY = 'gto-beginner-progress';

export const defaultProgress: ProgressState = {
  mode: 'cash',
  totalAnswers: 0,
  correctAnswers: 0,
  moduleStats: {
    preflop: { correct: 0, total: 0 },
    postflop: { correct: 0, total: 0 },
    pushFold: { correct: 0, total: 0 },
  },
  recentMistakes: [],
};

const mergeProgress = (incoming: Partial<ProgressState>): ProgressState => ({
  ...defaultProgress,
  ...incoming,
  moduleStats: {
    ...defaultProgress.moduleStats,
    ...(incoming.moduleStats ?? {}),
  },
  recentMistakes: incoming.recentMistakes ?? [],
});

export const loadProgress = (): ProgressState => {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return mergeProgress(JSON.parse(raw) as Partial<ProgressState>);
  } catch {
    return defaultProgress;
  }
};

export const saveProgress = (progress: ProgressState): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const exportProgress = (progress: ProgressState): string => JSON.stringify(progress, null, 2);

export const importProgress = (payload: string): ProgressState | null => {
  try {
    const parsed = JSON.parse(payload) as Partial<ProgressState>;
    if (typeof parsed.totalAnswers !== 'number') return null;
    return mergeProgress(parsed);
  } catch {
    return null;
  }
};
