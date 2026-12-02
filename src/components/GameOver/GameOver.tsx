import type { Difficulty, EquationOutcome, GameResult } from 'src/types/game';
import { click, focus, select } from 'websfx';

const OUTCOME_CONTENT: Record<
  EquationOutcome,
  { className: string; label: string }
> = {
  correct: {
    className:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    label: 'Correct',
  },
  wrong: {
    className:
      'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    label: 'Wrong',
  },
  skipped: {
    className:
      'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
    label: 'Skipped',
  },
};

interface GameOverProps {
  bestScore: number;
  difficulty: Difficulty;
  isNewBest: boolean;
  onChangeDifficulty: () => void;
  onPlayAgain: () => void;
  result: GameResult;
}

export function GameOver({
  bestScore,
  difficulty,
  isNewBest,
  onChangeDifficulty,
  onPlayAgain,
  result,
}: GameOverProps) {
  const accuracy =
    result.attempts === 0
      ? 0
      : Math.round((result.score / result.attempts) * 100);

  return (
    <main className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-center shadow-2xl shadow-indigo-200/50 backdrop-blur sm:p-8 dark:border-slate-700/80 dark:bg-slate-900/90 dark:shadow-black/30">
      <div
        aria-hidden="true"
        className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-rose-100 text-2xl dark:bg-rose-950/50"
      >
        ⏱️
      </div>

      <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
        Time's up!
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Nice job! Here's how you did.
      </p>

      <div className="mt-6 rounded-3xl bg-indigo-600 p-5 text-white shadow-lg shadow-indigo-300/50 dark:bg-indigo-500 dark:shadow-indigo-900/40">
        <p className="text-[0.65rem] font-bold tracking-[0.25em] text-indigo-100 uppercase">
          Score
        </p>
        <p className="mt-1 text-6xl font-black tabular-nums">{result.score}</p>
        <p
          className={`mt-2 text-sm font-bold ${
            isNewBest ? 'text-amber-300' : 'text-indigo-100'
          }`}
        >
          {isNewBest
            ? '✨ New personal best!'
            : `Personal best: ${String(bestScore)}`}
        </p>
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <dt className="text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
            Accuracy
          </dt>
          <dd className="mt-1 text-lg font-black text-slate-900 tabular-nums dark:text-white">
            {accuracy}%
          </dd>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <dt className="text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
            Best streak
          </dt>
          <dd className="mt-1 text-lg font-black text-slate-900 tabular-nums dark:text-white">
            {result.bestStreak}
          </dd>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <dt className="text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
            Difficulty
          </dt>
          <dd className="mt-1 text-lg font-black text-slate-900 capitalize dark:text-white">
            {difficulty}
          </dd>
        </div>
      </dl>

      <details className="group mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 text-left dark:border-slate-700 dark:bg-slate-800/40">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-200 dark:hover:bg-slate-700/60 [&::-webkit-details-marker]:hidden">
          <span>
            Review answers
            <span className="ml-2 font-semibold text-slate-400 dark:text-slate-500">
              ({result.history.length})
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-slate-400 transition-transform group-open:rotate-180 dark:text-slate-500"
          >
            ▾
          </span>
        </summary>

        {result.history.length === 0 ? (
          <p className="border-t border-slate-200 px-4 py-3.5 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No equations to review this round.
          </p>
        ) : (
          <ol className="max-h-64 space-y-2 overflow-y-auto border-t border-slate-200 p-3 dark:border-slate-700">
            {result.history.map((entry, index) => {
              const outcome = OUTCOME_CONTENT[entry.outcome];

              return (
                <li
                  className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 dark:bg-slate-900/70"
                  key={`${String(entry.equation.left)}-${entry.equation.operator}-${String(entry.equation.right)}-${entry.given}-${entry.outcome}-${String(index)}`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                      {entry.equation.left} {entry.equation.operator}{' '}
                      {entry.equation.right} = {entry.equation.answer}
                    </p>
                    {entry.outcome === 'wrong' && (
                      <p className="mt-0.5 text-sm text-rose-600 dark:text-rose-400">
                        You answered {entry.given}
                      </p>
                    )}
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-sm font-bold ${outcome.className}`}
                  >
                    {outcome.label}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </details>

      <div className="mt-5 space-y-2">
        <button
          className="w-full cursor-pointer rounded-2xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-300/50 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99] dark:bg-indigo-500 dark:shadow-indigo-900/40 dark:hover:bg-indigo-400"
          onClick={() => {
            select();
            onPlayAgain();
          }}
          onMouseEnter={() => {
            focus();
          }}
          type="button"
        >
          Play again
        </button>
        <button
          className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-base font-bold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-slate-700"
          onClick={() => {
            click();
            onChangeDifficulty();
          }}
          onMouseEnter={() => {
            focus();
          }}
          type="button"
        >
          Change difficulty
        </button>
      </div>
    </main>
  );
}
