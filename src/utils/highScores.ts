import type { BestScores, Difficulty } from 'src/types/game';

export const BEST_SCORES_STORAGE_KEY = 'math-sprint:best-scores';

function emptyBestScores(): BestScores {
  return { easy: 0, medium: 0, hard: 0 };
}

export function loadBestScores(): BestScores {
  try {
    const stored = localStorage.getItem(BEST_SCORES_STORAGE_KEY);

    if (!stored) {
      return emptyBestScores();
    }

    const parsed = JSON.parse(stored) as Partial<Record<Difficulty, unknown>>;

    return {
      easy: typeof parsed.easy === 'number' ? parsed.easy : 0,
      medium: typeof parsed.medium === 'number' ? parsed.medium : 0,
      hard: typeof parsed.hard === 'number' ? parsed.hard : 0,
    };
  } catch {
    return emptyBestScores();
  }
}

export function saveBestScores(bestScores: BestScores): void {
  try {
    localStorage.setItem(BEST_SCORES_STORAGE_KEY, JSON.stringify(bestScores));
  } catch {
    // Storage can be unavailable (private browsing, full quota). The game
    // still works, but the personal best will not persist.
  }
}
