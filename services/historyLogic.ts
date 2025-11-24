import { HistoryProblem } from '../types';

export const calculateCentury = (year: number): number => {
  if (year <= 0) return 0; // Invalid for this context, but safe return
  return Math.ceil(year / 100);
};

export const generateRandomYear = (): HistoryProblem => {
  // Generate a random year between 1 and 2050
  // Weigh it slightly towards common historical periods (optional, but keep simple for now)
  const year = Math.floor(Math.random() * 2024) + 1;
  const isBc = Math.random() < 0.3; // 30% chance of BC
  
  return {
    year,
    isBc,
    century: calculateCentury(year)
  };
};

export const generateRandomCentury = (): HistoryProblem => {
  // Generate a random century between 1 and 21
  const century = Math.floor(Math.random() * 21) + 1;
  const isBc = Math.random() < 0.3;

  // We don't strictly need a specific year here, but we return a representative one
  // just to satisfy the interface if needed, or we just use the century/isBc parts.
  const minYear = (century - 1) * 100 + 1;
  const maxYear = century * 100;
  const randomYearInCentury = Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear;

  return {
    century,
    isBc,
    year: randomYearInCentury
  };
};

export const checkYearInCentury = (inputYear: number, targetCentury: number): boolean => {
  const calculated = calculateCentury(inputYear);
  return calculated === targetCentury;
};