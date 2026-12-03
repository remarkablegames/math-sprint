import type {
  Difficulty,
  DifficultyOption,
  Equation,
  Operator,
} from 'src/types/game';

interface WeightedOperator {
  operator: Operator;
  weight: number;
}

interface DifficultyConfig {
  operations: readonly WeightedOperator[];
  additionMax: number;
  multiplicationMax: number;
}

const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    operations: [
      { operator: '+', weight: 1 },
      { operator: '−', weight: 1 },
    ],
    additionMax: 20,
    multiplicationMax: 10,
  },
  medium: {
    operations: [
      { operator: '+', weight: 1 },
      { operator: '−', weight: 1 },
      { operator: '×', weight: 1 },
    ],
    additionMax: 50,
    multiplicationMax: 10,
  },
  hard: {
    operations: [
      { operator: '+', weight: 3 },
      { operator: '−', weight: 3 },
      { operator: '×', weight: 3 },
      { operator: '÷', weight: 1 },
    ],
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
  const totalWeight = operations.reduce((sum, op) => sum + op.weight, 0);
  const pick = random() * totalWeight;
  let cumulative = 0;
  let operator: Operator = operations[operations.length - 1].operator;

  for (const op of operations) {
    cumulative += op.weight;
    if (pick < cumulative) {
      operator = op.operator;
      break;
    }
  }

  if (operator === '+') {
    const left = randomInteger(1, additionMax, random);
    const right = randomInteger(1, additionMax, random);

    return { left, operator, right, answer: left + right };
  }

  if (operator === '−') {
    let left = randomInteger(2, additionMax, random);
    let right = randomInteger(1, left - 1, random);
    let answer = left - right;
    let attempts = 0;

    while (difficulty === 'hard' && answer < 5 && attempts < 100) {
      left = randomInteger(2, additionMax, random);
      right = randomInteger(1, left - 1, random);
      answer = left - right;
      attempts += 1;
    }

    return { left, operator, right, answer };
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
