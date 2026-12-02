import {
  BEST_SCORES_STORAGE_KEY,
  loadBestScores,
  saveBestScores,
} from './highScores';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('loadBestScores', () => {
  it('returns empty scores when nothing is stored', () => {
    expect(loadBestScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('loads saved scores', () => {
    localStorage.setItem(
      BEST_SCORES_STORAGE_KEY,
      JSON.stringify({ easy: 12, medium: 7, hard: 4 }),
    );

    expect(loadBestScores()).toEqual({ easy: 12, medium: 7, hard: 4 });
  });

  it('defaults missing or non-numeric scores to zero', () => {
    localStorage.setItem(
      BEST_SCORES_STORAGE_KEY,
      JSON.stringify({ easy: 5, medium: 'seven' }),
    );

    expect(loadBestScores()).toEqual({ easy: 5, medium: 0, hard: 0 });
  });

  it('ignores scores that are not numbers', () => {
    localStorage.setItem(
      BEST_SCORES_STORAGE_KEY,
      JSON.stringify({ easy: '1', medium: '2', hard: '3' }),
    );

    expect(loadBestScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('returns empty scores when stored data is corrupt', () => {
    localStorage.setItem(BEST_SCORES_STORAGE_KEY, 'not-json');

    expect(loadBestScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('returns empty scores when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(loadBestScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });
});

describe('saveBestScores', () => {
  it('saves scores as JSON', () => {
    saveBestScores({ easy: 3, medium: 8, hard: 15 });

    expect(localStorage.getItem(BEST_SCORES_STORAGE_KEY)).toBe(
      JSON.stringify({ easy: 3, medium: 8, hard: 15 }),
    );
  });

  it('ignores storage write errors', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded');
    });

    expect(() => {
      saveBestScores({ easy: 1, medium: 2, hard: 3 });
    }).not.toThrow();
  });
});
