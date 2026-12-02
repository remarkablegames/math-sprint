import { render, screen } from '@testing-library/react';
import type { Equation as EquationValue } from 'src/types/game';

import { Equation } from '.';

const EQUATIONS: readonly {
  equation: EquationValue;
  label: string;
  text: string;
}[] = [
  {
    equation: { left: 2, operator: '+', right: 3, answer: 5 },
    label: '2 plus 3 equals what?',
    text: '2 + 3 = ?',
  },
  {
    equation: { left: 9, operator: '−', right: 4, answer: 5 },
    label: '9 minus 4 equals what?',
    text: '9 − 4 = ?',
  },
  {
    equation: { left: 6, operator: '×', right: 7, answer: 42 },
    label: '6 times 7 equals what?',
    text: '6 × 7 = ?',
  },
  {
    equation: { left: 20, operator: '÷', right: 5, answer: 4 },
    label: '20 divided by 5 equals what?',
    text: '20 ÷ 5 = ?',
  },
];

describe('Equation component', () => {
  it('renders every operator with an accessible label', () => {
    const { rerender } = render(<Equation equation={EQUATIONS[0].equation} />);

    for (const { equation, label, text } of EQUATIONS) {
      rerender(<Equation equation={equation} />);

      const equationElement = screen.getByRole('math');
      expect(equationElement).toHaveAccessibleName(label);
      expect(equationElement).toHaveTextContent(text);
    }
  });
});
