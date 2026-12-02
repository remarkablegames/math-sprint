import {
  loadHighScores,
  LOCAL_STORAGE_KEY,
  saveHighScores,
} from './highScores';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('loadHighScores', () => {
  it('returns empty scores when nothing is stored', () => {
    expect(loadHighScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('loads saved scores', () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ highScores: { easy: 12, medium: 7, hard: 4 } }),
    );

    expect(loadHighScores()).toEqual({ easy: 12, medium: 7, hard: 4 });
  });

  it('loads scores stored in the old flat format', () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ easy: 5, medium: 3, hard: 1 }),
    );

    expect(loadHighScores()).toEqual({ easy: 5, medium: 3, hard: 1 });
  });

  it('returns empty scores when stored value is null', () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, 'null');

    expect(loadHighScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('defaults missing or non-numeric scores to zero', () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ highScores: { easy: 5, medium: 'seven' } }),
    );

    expect(loadHighScores()).toEqual({ easy: 5, medium: 0, hard: 0 });
  });

  it('ignores scores that are not numbers', () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ highScores: { easy: '1', medium: '2', hard: '3' } }),
    );

    expect(loadHighScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('returns empty scores when stored data is corrupt', () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, 'not-json');

    expect(loadHighScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });

  it('returns empty scores when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(loadHighScores()).toEqual({ easy: 0, medium: 0, hard: 0 });
  });
});

describe('saveHighScores', () => {
  it('saves scores as JSON', () => {
    saveHighScores({ easy: 3, medium: 8, hard: 15 });

    expect(localStorage.getItem(LOCAL_STORAGE_KEY)).toBe(
      JSON.stringify({ highScores: { easy: 3, medium: 8, hard: 15 } }),
    );
  });

  it('ignores storage write errors', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded');
    });

    expect(() => {
      saveHighScores({ easy: 1, medium: 2, hard: 3 });
    }).not.toThrow();
  });
});
