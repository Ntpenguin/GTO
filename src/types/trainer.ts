export type Mode = 'cash' | 'tournament';

export type Action = 'fold' | 'call' | 'raise' | 'push' | 'check' | 'bet';

export type ModuleType = 'preflop' | 'pushFold' | 'postflop';

export interface DrillQuestion {
  id: string;
  module: ModuleType;
  hand: string;
  position: string;
  villainAction: string;
  effectiveStackBb: number;
  correctAction: Action;
  why: string[];
  context: Mode;
}

export interface ProgressState {
  mode: Mode;
  totalAnswers: number;
  correctAnswers: number;
  moduleStats: Record<ModuleType, { correct: number; total: number }>;
  recentMistakes: Array<{ questionId: string; module: ModuleType; note: string }>;
}
