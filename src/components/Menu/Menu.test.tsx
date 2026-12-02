import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Menu } from '.';

describe('Menu component', () => {
  it('shows the game, difficulty options, and empty personal best', () => {
    render(
      <Menu
        bestScore={0}
        difficulty="easy"
        onSelectDifficulty={vi.fn()}
        onStart={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Math Sprint' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^easy/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: /^medium/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByRole('button', { name: /^hard/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('—')).toBeInTheDocument();
  });

  it('selects a difficulty and starts the sprint', async () => {
    const user = userEvent.setup();
    const onSelectDifficulty = vi.fn();
    const onStart = vi.fn();

    render(
      <Menu
        bestScore={14}
        difficulty="easy"
        onSelectDifficulty={onSelectDifficulty}
        onStart={onStart}
      />,
    );

    expect(screen.getByText('14')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^medium/i }));
    expect(onSelectDifficulty).toHaveBeenCalledWith('medium');

    await user.click(screen.getByRole('button', { name: 'Start' }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('marks the active difficulty and displays the personal best', () => {
    const { rerender } = render(
      <Menu
        bestScore={14}
        difficulty="easy"
        onSelectDifficulty={vi.fn()}
        onStart={vi.fn()}
      />,
    );

    rerender(
      <Menu
        bestScore={14}
        difficulty="hard"
        onSelectDifficulty={vi.fn()}
        onStart={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: /^hard/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: /^easy/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
