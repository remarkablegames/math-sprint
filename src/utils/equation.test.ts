import type { Difficulty } from 'src/types/game';

import { generateEquation } from './equation';

function sequenceRandom(...values: number[]): () => number {
  let index = 0;

  return () => values[index++] ?? 0;
}

describe('generateEquation', () => {
  it('generates an easy addition equation', () => {
    const equation = generateEquation('easy', sequenceRandom(0, 0, 0));

    expect(equation).toEqual({
      left: 1,
      operator: '+',
      right: 1,
      answer: 2,
    });
  });

  it('generates an easy subtraction equation with a positive answer', () => {
    const equation = generateEquation(
      'easy',
      sequenceRandom(0.5, 0.999, 0.999),
    );

    expect(equation).toEqual({
      left: 20,
      operator: '−',
      right: 19,
      answer: 1,
    });
  });

  it('generates a medium multiplication equation', () => {
    const equation = generateEquation('medium', sequenceRandom(0.9, 0, 0));

    expect(equation).toEqual({
      left: 2,
      operator: '×',
      right: 2,
      answer: 4,
    });
  });

  it('keeps medium subtraction within range', () => {
    const equation = generateEquation(
      'medium',
      sequenceRandom(0.4, 0.999, 0.5),
    );

    expect(equation.left).toBe(50);
    expect(equation.operator).toBe('−');
    expect(equation.answer).toBeGreaterThan(0);
  });

  it('retries hard subtraction until answer is at least 5', () => {
    const equation = generateEquation(
      'hard',
      sequenceRandom(0.4, 0, 0, 0.999, 0.5),
    );

    expect(equation.operator).toBe('−');
    expect(equation.answer).toBeGreaterThanOrEqual(5);
  });

  it('generates a hard division equation with a whole-number answer', () => {
    const equation = generateEquation('hard', sequenceRandom(0.9, 0, 0));

    expect(equation).toEqual({
      left: 4,
      operator: '÷',
      right: 2,
      answer: 2,
    });
  });

  it('keeps hard addition within range', () => {
    const equation = generateEquation('hard', sequenceRandom(0, 0.999, 0.999));

    expect(equation).toEqual({
      left: 100,
      operator: '+',
      right: 100,
      answer: 200,
    });
  });

  it('keeps hard multiplication within range', () => {
    const equation = generateEquation(
      'hard',
      sequenceRandom(0.7, 0.999, 0.999),
    );

    expect(equation).toEqual({
      left: 12,
      operator: '×',
      right: 12,
      answer: 144,
    });
  });

  it('uses Math.random by default', () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0);
    const equation = generateEquation('easy');

    expect(randomSpy).toHaveBeenCalled();
    expect(equation.answer).toBe(2);
  });

  it.each<Difficulty>(['easy', 'medium', 'hard'])(
    'always produces a valid equation on %s',
    (difficulty) => {
      const equation = generateEquation(difficulty);
      const expectedAnswer =
        equation.operator === '+'
          ? equation.left + equation.right
          : equation.operator === '−'
            ? equation.left - equation.right
            : equation.operator === '×'
              ? equation.left * equation.right
              : equation.left / equation.right;

      expect(equation.answer).toBe(expectedAnswer);
      expect(Number.isInteger(equation.answer)).toBe(true);
      expect(equation.answer).toBeGreaterThan(0);
    },
  );
});
