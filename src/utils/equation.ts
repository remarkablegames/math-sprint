import type {
  Difficulty,
  DifficultyOption,
  Equation,
  Operator,
} from 'src/types/game';

interface DifficultyConfig {
  operations: readonly Operator[];
  additionMax: number;
  multiplicationMax: number;
}

const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    operations: ['+', '−'],
    additionMax: 20,
    multiplicationMax: 10,
  },
  medium: {
    operations: ['+', '−', '×'],
    additionMax: 50,
    multiplicationMax: 10,
  },
  hard: {
    operations: ['+', '−', '×', '÷'],
    additionMax: 100,
    multiplicationMax: 12,
  },
};

export const DIFFICULTIES: readonly DifficultyOption[] = [
  {
    id: 'easy',
    label: 'Easy',
    description: 'Add and subtract to 20',
  },
  {
    id: 'medium',
    label: 'Medium',
    description: 'Plus times tables to 10',
  },
  {
    id: 'hard',
    label: 'Hard',
    description: 'All four operations',
  },
];

function randomInteger(min: number, max: number, random: () => number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

export function generateEquation(
  difficulty: Difficulty,
  random: () => number = Math.random,
): Equation {
  const { operations, additionMax, multiplicationMax } =
    DIFFICULTY_CONFIG[difficulty];
  const operator = operations[Math.floor(random() * operations.length)];

  if (operator === '+') {
    const left = randomInteger(1, additionMax, random);
    const right = randomInteger(1, additionMax, random);

    return { left, operator, right, answer: left + right };
  }

  if (operator === '−') {
    const left = randomInteger(2, additionMax, random);
    const right = randomInteger(1, left - 1, random);

    return { left, operator, right, answer: left - right };
  }

  if (operator === '×') {
    const left = randomInteger(2, multiplicationMax, random);
    const right = randomInteger(2, multiplicationMax, random);

    return { left, operator, right, answer: left * right };
  }

  const right = randomInteger(2, multiplicationMax, random);
  const answer = randomInteger(2, multiplicationMax, random);

  return { left: right * answer, operator, right, answer };
}
