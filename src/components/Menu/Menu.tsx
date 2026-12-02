import type { Difficulty } from 'src/types/game';
import { DIFFICULTIES } from 'src/utils/equation';
import { focus, open, select } from 'websfx';

interface MenuProps {
  bestScore: number;
  difficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onStart: () => void;
}

export function Menu({
  bestScore,
  difficulty,
  onSelectDifficulty,
  onStart,
}: MenuProps) {
  return (
    <main className="w-full max-w-lg rounded-3xl border border-white/80 bg-white/90 p-6 shadow-2xl shadow-indigo-200/50 backdrop-blur sm:p-9 dark:border-slate-700/80 dark:bg-slate-900/90 dark:shadow-black/30">
      <div className="text-center">
        <div
          aria-hidden="true"
          className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-indigo-600 text-3xl text-white shadow-lg shadow-indigo-300/50 dark:bg-indigo-500 dark:shadow-indigo-900/50"
        >
          +
        </div>
        <p className="mt-4 text-sm font-bold tracking-[0.2em] text-indigo-600 uppercase dark:text-indigo-400">
          60-second arithmetic
        </p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Math Sprint
        </h1>
        <p className="text-md mx-auto mt-3 leading-6 text-slate-600 dark:text-slate-400">
          Solve as many equations as you can before time runs out.
        </p>
      </div>

      <fieldset className="mt-8">
        <legend className="text-sm font-bold text-slate-900 dark:text-white">
          Choose your difficulty
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {DIFFICULTIES.map(({ id, label, description }) => {
            const isSelected = id === difficulty;

            return (
              <button
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-2xl border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98] ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-300/40 dark:border-indigo-400 dark:bg-indigo-500 dark:shadow-indigo-900/40'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-slate-700'
                }`}
                key={id}
                onClick={() => {
                  select();
                  onSelectDifficulty(id);
                }}
                onMouseEnter={() => {
                  focus();
                }}
                type="button"
              >
                <span className="block text-sm font-bold">{label}</span>
                <span className="mt-1 block text-sm leading-4 opacity-80">
                  {description}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Personal best
        </span>
        <span className="text-lg font-black text-indigo-600 tabular-nums dark:text-indigo-400">
          {bestScore > 0 ? bestScore : '—'}
        </span>
      </div>

      <button
        className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-indigo-300/50 transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99] dark:bg-indigo-500 dark:shadow-indigo-900/40 dark:hover:bg-indigo-400"
        onClick={() => {
          open();
          onStart();
        }}
        onMouseEnter={() => {
          focus();
        }}
        type="button"
      >
        Start
        <span aria-hidden="true">→</span>
      </button>

      <p className="mt-4 text-center text-sm leading-5 text-slate-500 dark:text-slate-400">
        Type or tap your answer. Correct answers advance automatically.
      </p>
    </main>
  );
}
