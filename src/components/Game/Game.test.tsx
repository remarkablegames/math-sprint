import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { deselect } from 'websfx';

import { Game } from '.';

vi.mock('websfx', async (importOriginal) => {
  const actual = await importOriginal<typeof import('websfx')>();
  return {
    ...actual,
    deselect: vi.fn(),
  };
});

vi.mock('src/utils/equation', () => ({
  generateEquation: () => ({ left: 7, operator: '×', right: 8, answer: 56 }),
}));

function renderGame() {
  const onFinish = vi.fn();
  const onQuit = vi.fn();

  render(<Game difficulty="easy" onFinish={onFinish} onQuit={onQuit} />);

  return { onFinish, onQuit };
}

describe('Game component', () => {
  it('renders the starting state', () => {
    renderGame();

    expect(screen.getByRole('timer')).toHaveTextContent('1:00');
    expect(screen.getByTestId('score')).toHaveTextContent('0');
    expect(screen.getByTestId('streak')).toHaveTextContent('0');
    expect(screen.getByLabelText('Your answer')).toHaveValue('');
    expect(screen.getByRole('math')).toHaveTextContent('7 × 8 = ?');
    expect(screen.getByText('Type or tap your answer.')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Delete last digit' }),
    ).toBeDisabled();
  });

  it('advances automatically when the correct answer is typed', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.click(screen.getByRole('button', { name: '5' }));
    expect(screen.getByLabelText('Your answer')).toHaveValue('5');
    expect(
      screen.getByRole('button', { name: 'Delete last digit' }),
    ).toBeEnabled();

    await user.click(screen.getByRole('button', { name: '6' }));

    expect(screen.getByTestId('score')).toHaveTextContent('1');
    expect(screen.getByTestId('streak')).toHaveTextContent('1');
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByLabelText('Your answer')).toHaveValue('');
  });

  it('moves to a new equation after a miss', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: '5' }));

    expect(screen.getByTestId('score')).toHaveTextContent('0');
    expect(screen.getByTestId('streak')).toHaveTextContent('0');
    expect(screen.getByText('Not quite.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your answer')).toHaveValue('');
  });

  it('accepts answers from the keyboard', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.type(screen.getByLabelText('Your answer'), '56');

    expect(screen.getByTestId('score')).toHaveTextContent('1');
    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });

  it('plays type sound on keyboard typing', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.type(screen.getByLabelText('Your answer'), '5');

    expect(vi.mocked(deselect)).toHaveBeenCalledTimes(1);
  });

  it('does not play deselect sound when clearing input', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.type(screen.getByLabelText('Your answer'), '5');
    expect(vi.mocked(deselect)).toHaveBeenCalledTimes(1);

    fireEvent.change(screen.getByLabelText('Your answer'), {
      target: { value: '' },
    });

    expect(vi.mocked(deselect)).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Your answer')).toHaveValue('');
  });

  it('deletes the last digit', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.type(screen.getByLabelText('Your answer'), '5');
    await user.click(screen.getByRole('button', { name: 'Delete last digit' }));

    expect(screen.getByLabelText('Your answer')).toHaveValue('');
    expect(
      screen.getByRole('button', { name: 'Delete last digit' }),
    ).toBeDisabled();
  });

  it('skips the current equation and resets the streak', async () => {
    const user = userEvent.setup();
    renderGame();

    await user.type(screen.getByLabelText('Your answer'), '56');
    expect(screen.getByTestId('streak')).toHaveTextContent('1');

    await user.click(screen.getByRole('button', { name: 'Skip equation' }));

    expect(screen.getByTestId('score')).toHaveTextContent('1');
    expect(screen.getByTestId('streak')).toHaveTextContent('0');
    expect(screen.getByText('Type or tap your answer.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your answer')).toHaveValue('');
  });

  it('quits back to the menu', async () => {
    const user = userEvent.setup();
    const { onQuit } = renderGame();

    await user.click(screen.getByRole('button', { name: 'Quit game' }));

    expect(onQuit).toHaveBeenCalledTimes(1);
  });
});

describe('Game timer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it('warns when time is low and finishes at zero', () => {
    const { onFinish } = renderGame();

    expect(screen.getByRole('timer')).not.toHaveClass('text-rose-600');

    act(() => {
      vi.advanceTimersByTime(50000);
    });

    const timer = screen.getByRole('timer');
    expect(timer).toHaveTextContent('0:10');
    expect(timer).toHaveClass('text-rose-600');

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.getByRole('timer')).toHaveTextContent('0:00');
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish).toHaveBeenCalledWith({
      score: 0,
      attempts: 0,
      bestStreak: 0,
      history: [],
    });
  });
});
