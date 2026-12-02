import type { Difficulty, HighScores } from 'src/types/game';

export const LOCAL_STORAGE_KEY = 'org.remarkablegames.math-sprint';

function emptyHighScores(): HighScores {
  return { easy: 0, medium: 0, hard: 0 };
}

export function loadHighScores(): HighScores {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);

    if (!stored) {
      return emptyHighScores();
    }

    const parsed = JSON.parse(stored) as {
      highScores?: Partial<Record<Difficulty, unknown>>;
    } | null;

    const scores = (parsed?.highScores ?? parsed ?? {}) as Partial<
      Record<Difficulty, unknown>
    >;

    return {
      easy: typeof scores.easy === 'number' ? scores.easy : 0,
      medium: typeof scores.medium === 'number' ? scores.medium : 0,
      hard: typeof scores.hard === 'number' ? scores.hard : 0,
    };
  } catch {
    return emptyHighScores();
  }
}

export function saveHighScores(highScores: HighScores): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ highScores }));
  } catch {
    // Storage can be unavailable (private browsing, full quota). The game
    // still works, but the personal best will not persist.
  }
}
