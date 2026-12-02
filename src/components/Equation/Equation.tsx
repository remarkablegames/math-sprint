import type { Equation as EquationValue, Operator } from 'src/types/game';

const OPERATOR_NAMES: Record<Operator, string> = {
  '+': 'plus',
  '−': 'minus',
  '×': 'times',
  '÷': 'divided by',
};

interface EquationProps {
  equation: EquationValue;
}

export function Equation({ equation }: EquationProps) {
  const { left, operator, right } = equation;

  return (
    <p
      aria-label={`${String(left)} ${OPERATOR_NAMES[operator]} ${String(
        right,
      )} equals what?`}
      className="text-4xl font-black tracking-tight text-slate-900 tabular-nums sm:text-5xl dark:text-white"
      role="math"
    >
      {left}{' '}
      <span className="text-indigo-500 dark:text-indigo-400">{operator}</span>{' '}
      {right} <span className="text-slate-400 dark:text-slate-500">= ?</span>
    </p>
  );
}
