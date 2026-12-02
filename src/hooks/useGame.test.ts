import { act, renderHook } from '@testing-library/react';

import type { GameController } from './useGame';
import { useGame } from './useGame';

vi.mock('src/utils/equation', () => ({
  generateEquation: () => ({ left: 7, operator: '×', right: 8, answer: 56 }),
}));

function typeDigits(result: { current: GameController }, value: string): void {
  for (const digit of value) {
    act(() => {
      result.current.appendDigit(digit);
    });
  }
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('useGame', () => {
  it('starts with a fresh round', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    expect(result.current.equation).toEqual({
      left: 7,
      operator: '×',
      right: 8,
      answer: 56,
    });
    expect(result.current.input).toBe('');
    expect(result.current.score).toBe(0);
    expect(result.current.streak).toBe(0);
    expect(result.current.bestStreak).toBe(0);
    expect(result.current.timeLeft).toBe(60);
    expect(result.current.feedback).toBeNull();
    expect(vi.getTimerCount()).toBe(1);
  });

  it('advances automatically when the correct answer is typed', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    typeDigits(result, '56');

    expect(result.current.score).toBe(1);
    expect(result.current.streak).toBe(1);
    expect(result.current.bestStreak).toBe(1);
    expect(result.current.feedback).toBe('correct');
    expect(result.current.input).toBe('');
  });

  it('keeps partial answers and sanitizes input', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    act(() => {
      result.current.changeInput('5x');
    });

    expect(result.current.input).toBe('5');
    expect(result.current.score).toBe(0);
  });

  it('starts a new equation after a miss', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    act(() => {
      result.current.changeInput('55');
    });

    expect(result.current.feedback).toBe('wrong');
    expect(result.current.score).toBe(0);
    expect(result.current.streak).toBe(0);
    expect(result.current.input).toBe('');
  });

  it('removes the last digit and clears feedback', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    act(() => {
      result.current.changeInput('55');
    });
    act(() => {
      result.current.appendDigit('5');
    });
    act(() => {
      result.current.backspace();
    });

    expect(result.current.input).toBe('');
    expect(result.current.feedback).toBeNull();
  });

  it('skips to a new equation and resets the streak', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    typeDigits(result, '56');
    const previousEquation = result.current.equation;

    act(() => {
      result.current.skip();
    });

    expect(result.current.equation).not.toBe(previousEquation);
    expect(result.current.score).toBe(1);
    expect(result.current.streak).toBe(0);
    expect(result.current.input).toBe('');
    expect(result.current.feedback).toBeNull();

    act(() => {
      vi.advanceTimersByTime(60000);
    });

    expect(onFinish).toHaveBeenCalledWith({
      score: 1,
      attempts: 1,
      bestStreak: 1,
      history: [
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '56',
          outcome: 'correct',
        },
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '',
          outcome: 'skipped',
        },
      ],
    });
  });

  it('tracks the best streak and reports the final result', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    typeDigits(result, '56');
    typeDigits(result, '56');
    typeDigits(result, '55');
    typeDigits(result, '56');

    expect(result.current.streak).toBe(1);
    expect(result.current.bestStreak).toBe(2);

    act(() => {
      vi.advanceTimersByTime(60000);
    });

    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish).toHaveBeenCalledWith({
      score: 3,
      attempts: 4,
      bestStreak: 2,
      history: [
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '56',
          outcome: 'correct',
        },
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '56',
          outcome: 'correct',
        },
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '55',
          outcome: 'wrong',
        },
        {
          equation: { left: 7, operator: '×', right: 8, answer: 56 },
          given: '56',
          outcome: 'correct',
        },
      ],
    });
  });

  it('counts down and finishes when time runs out', () => {
    const onFinish = vi.fn();
    const { result } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.timeLeft).toBe(59);

    act(() => {
      vi.advanceTimersByTime(59000);
    });

    expect(result.current.timeLeft).toBe(0);
    expect(onFinish).toHaveBeenCalledWith({
      score: 0,
      attempts: 0,
      bestStreak: 0,
      history: [],
    });
  });

  it('clears the timer when unmounted', () => {
    const onFinish = vi.fn();
    const { unmount } = renderHook(() =>
      useGame({ difficulty: 'easy', onFinish }),
    );

    expect(vi.getTimerCount()).toBe(1);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
