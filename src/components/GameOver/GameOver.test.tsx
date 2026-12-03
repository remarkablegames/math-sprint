import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { hover, open } from 'websfx';

import { GameOver } from '.';

vi.mock('websfx', () => ({
  click: vi.fn(),
  focus: vi.fn(),
  hover: vi.fn(),
  open: vi.fn(),
  select: vi.fn(),
}));

function getReviewAnswersSummary(): HTMLElement {
  const span = screen.getByText('Review answers');
  const summary = span.parentElement;
  if (!summary) throw new Error('review answers summary not found');
  return summary;
}

describe('GameOver component', () => {
  it('shows the result summary, personal best, and answer review', () => {
    render(
      <GameOver
        bestScore={12}
        difficulty="medium"
        isNewBest={false}
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{
          score: 8,
          attempts: 10,
          bestStreak: 5,
          history: [
            {
              equation: { left: 7, operator: '×', right: 8, answer: 56 },
              given: '56',
              outcome: 'correct',
            },
            {
              equation: { left: 9, operator: '+', right: 4, answer: 13 },
              given: '12',
              outcome: 'wrong',
            },
            {
              equation: { left: 6, operator: '÷', right: 3, answer: 2 },
              given: '',
              outcome: 'skipped',
            },
          ],
        }}
      />,
    );

    expect(
      screen.getByRole('heading', { name: /time's up/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('Personal best: 12')).toBeInTheDocument();
    expect(screen.getByText('80%')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('medium')).toBeInTheDocument();

    expect(screen.getByText(/review answers/i)).toBeInTheDocument();
    expect(screen.getByText('(3)')).toBeInTheDocument();
    expect(screen.getByText('7 × 8 = 56')).toBeInTheDocument();
    expect(screen.getByText('9 + 4 = 13')).toBeInTheDocument();
    expect(screen.getByText('6 ÷ 3 = 2')).toBeInTheDocument();
    expect(screen.getByText('You answered 12')).toBeInTheDocument();
    expect(screen.getByText('Correct')).toBeInTheDocument();
    expect(screen.getByText('Wrong')).toBeInTheDocument();
    expect(screen.getByText('Skipped')).toBeInTheDocument();
    expect(screen.getAllByText(/you answered/i)).toHaveLength(1);
  });

  it('announces a new personal best and handles an empty run', () => {
    render(
      <GameOver
        bestScore={0}
        difficulty="easy"
        isNewBest
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{ score: 0, attempts: 0, bestStreak: 0, history: [] }}
      />,
    );

    expect(screen.getByText('✨ New personal best!')).toBeInTheDocument();
    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByText('(0)')).toBeInTheDocument();
    expect(
      screen.getByText('No equations to review this round.'),
    ).toBeInTheDocument();
  });

  it('plays open sound when reviewing answers', () => {
    render(
      <GameOver
        bestScore={0}
        difficulty="easy"
        isNewBest={false}
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{ score: 0, attempts: 0, bestStreak: 0, history: [] }}
      />,
    );

    const summary = getReviewAnswersSummary();

    fireEvent.click(summary);

    expect(vi.mocked(open)).toHaveBeenCalledTimes(1);
  });

  it('plays hover sound when hovering review answers', () => {
    render(
      <GameOver
        bestScore={0}
        difficulty="easy"
        isNewBest={false}
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{ score: 0, attempts: 0, bestStreak: 0, history: [] }}
      />,
    );

    const summary = getReviewAnswersSummary();

    fireEvent.mouseEnter(summary);

    expect(vi.mocked(hover)).toHaveBeenCalledTimes(1);
  });

  it('handles play again and change difficulty', async () => {
    const user = userEvent.setup();
    const onChangeDifficulty = vi.fn();
    const onPlayAgain = vi.fn();

    render(
      <GameOver
        bestScore={3}
        difficulty="easy"
        isNewBest={false}
        onChangeDifficulty={onChangeDifficulty}
        onPlayAgain={onPlayAgain}
        result={{
          score: 3,
          attempts: 3,
          bestStreak: 3,
          history: [
            {
              equation: { left: 7, operator: '×', right: 8, answer: 56 },
              given: '56',
              outcome: 'correct',
            },
          ],
        }}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Play again' }));
    await user.click(screen.getByRole('button', { name: 'Change difficulty' }));

    expect(onPlayAgain).toHaveBeenCalledTimes(1);
    expect(onChangeDifficulty).toHaveBeenCalledTimes(1);
  });
});
