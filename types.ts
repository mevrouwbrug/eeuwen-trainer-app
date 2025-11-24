export enum GameMode {
  MENU = 'MENU',
  YEAR_TO_CENTURY = 'YEAR_TO_CENTURY',
  CENTURY_TO_YEAR = 'CENTURY_TO_YEAR',
}

export interface HistoryProblem {
  year: number;
  isBc: boolean;
  century: number;
}

export type FeedbackStatus = 'idle' | 'correct' | 'incorrect';
