import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { BEST_SCORES_STORAGE_KEY } from 'src/utils/highScores';

import { App } from '.';

vi.mock('src/utils/equation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('src/utils/equation')>();

  return {
    ...actual,
    generateEquation: () => ({ left: 7, operator: '×', right: 8, answer: 56 }),
  };
});

function startSprint(): void {
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
}

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('App', () => {
  it('shows the stored personal best on the menu', () => {
    localStorage.setItem(
      BEST_SCORES_STORAGE_KEY,
      JSON.stringify({ easy: 7, medium: 0, hard: 0 }),
    );

    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Math Sprint' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Personal best').parentElement).toHaveTextContent(
      '7',
    );
  });

  it('starts a sprint with the selected difficulty and can quit', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /^medium/i }));
    startSprint();

    expect(screen.getByRole('timer')).toHaveTextContent('1:00');
    expect(screen.getByText('medium sprint')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Quit game' }));

    expect(
      screen.getByRole('heading', { name: 'Math Sprint' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^medium/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('saves a new personal best and starts a fresh round', () => {
    render(<App />);
    startSprint();

    fireEvent.change(screen.getByLabelText('Your answer'), {
      target: { value: '56' },
    });

    expect(screen.getByTestId('score')).toHaveTextContent('1');

    act(() => {
      vi.advanceTimersByTime(60000);
    });

    expect(
      screen.getByRole('heading', { name: /time's up/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('✨ New personal best!')).toBeInTheDocument();
    expect(
      JSON.parse(localStorage.getItem(BEST_SCORES_STORAGE_KEY) ?? '{}'),
    ).toEqual({ easy: 1, medium: 0, hard: 0 });

    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));

    expect(screen.getByRole('timer')).toHaveTextContent('1:00');
    expect(screen.getByTestId('score')).toHaveTextContent('0');

    fireEvent.click(screen.getByRole('button', { name: 'Quit game' }));

    expect(screen.getByText('Personal best').parentElement).toHaveTextContent(
      '1',
    );
  });

  it('keeps an existing personal best and changes difficulty', () => {
    localStorage.setItem(
      BEST_SCORES_STORAGE_KEY,
      JSON.stringify({ easy: 10, medium: 0, hard: 0 }),
    );

    render(<App />);
    startSprint();

    act(() => {
      vi.advanceTimersByTime(60000);
    });

    expect(screen.getByText('Personal best: 10')).toBeInTheDocument();
    expect(screen.queryByText('✨ New personal best!')).not.toBeInTheDocument();
    expect(
      JSON.parse(localStorage.getItem(BEST_SCORES_STORAGE_KEY) ?? '{}'),
    ).toEqual({ easy: 10, medium: 0, hard: 0 });

    fireEvent.click(screen.getByRole('button', { name: 'Change difficulty' }));

    expect(
      screen.getByRole('heading', { name: 'Math Sprint' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Personal best').parentElement).toHaveTextContent(
      '10',
    );
  });
});
