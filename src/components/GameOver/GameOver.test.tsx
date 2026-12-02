import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { GameOver } from '.';

describe('GameOver component', () => {
  it('shows the result summary and personal best', () => {
    render(
      <GameOver
        bestScore={12}
        difficulty="medium"
        isNewBest={false}
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{ score: 8, attempts: 10, bestStreak: 5 }}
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
  });

  it('announces a new personal best and handles an empty run', () => {
    render(
      <GameOver
        bestScore={0}
        difficulty="easy"
        isNewBest
        onChangeDifficulty={vi.fn()}
        onPlayAgain={vi.fn()}
        result={{ score: 0, attempts: 0, bestStreak: 0 }}
      />,
    );

    expect(screen.getByText('✨ New personal best!')).toBeInTheDocument();
    expect(screen.getByText('0%')).toBeInTheDocument();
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
        result={{ score: 3, attempts: 3, bestStreak: 3 }}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Play again' }));
    await user.click(screen.getByRole('button', { name: 'Change difficulty' }));

    expect(onPlayAgain).toHaveBeenCalledTimes(1);
    expect(onChangeDifficulty).toHaveBeenCalledTimes(1);
  });
});
