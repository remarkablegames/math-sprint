export type Difficulty = 'easy' | 'medium' | 'hard';

export type Operator = '+' | '−' | '×' | '÷';

export interface Equation {
  left: number;
  operator: Operator;
  right: number;
  answer: number;
}

export interface DifficultyOption {
  id: Difficulty;
  label: string;
  description: string;
}

export interface BestScores {
  easy: number;
  medium: number;
  hard: number;
}

export interface GameResult {
  score: number;
  attempts: number;
  bestStreak: number;
}

export type Feedback = 'correct' | 'wrong' | null;
