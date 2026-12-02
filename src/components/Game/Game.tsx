import { useEffect, useRef } from 'react';
import {
  GAME_DURATION_SECONDS,
  LOW_TIME_THRESHOLD_SECONDS,
} from 'src/constants/game';
import { useGame } from 'src/hooks/useGame';
import type { Difficulty, GameResult } from 'src/types/game';
import { formatTime } from 'src/utils/formatTime';
import { cancel, focus } from 'websfx';

import { Equation } from '../Equation';
import { Keypad } from '../Keypad';

const FEEDBACK_CONTENT = {
  correct: {
    message: 'Correct!',
    className: 'text-emerald-600 dark:text-emerald-400',
  },
  wrong: {
    message: 'Not quite.',
    className: 'text-rose-600 dark:text-rose-400',
  },
};

const IDLE_FEEDBACK = {
  message: 'Type or tap your answer.',
  className: 'text-slate-500 dark:text-slate-400',
};

interface GameProps {
  difficulty: Difficulty;
  onFinish: (result: GameResult) => void;
  onQuit: () => void;
}

export function Game({ difficulty, onFinish, onQuit }: GameProps) {
  const {
    equation,
    input,
    score,
    streak,
    timeLeft,
    feedback,
    changeInput,
    appendDigit,
    backspace,
    skip,
  } = useGame({ difficulty, onFinish });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [equation]);

  const isLowTime = timeLeft <= LOW_TIME_THRESHOLD_SECONDS;
  const progress = (timeLeft / GAME_DURATION_SECONDS) * 100;
  const feedbackContent = feedback ? FEEDBACK_CONTENT[feedback] : IDLE_FEEDBACK;

  function focusInput() {
    inputRef.current?.focus();
  }

  function handleDigit(digit: string) {
    appendDigit(digit);
    focusInput();
  }

  function handleBackspace() {
    backspace();
    focusInput();
  }

  function handleSkip() {
    skip();
    focusInput();
  }

  return (
    <main className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-4 shadow-2xl shadow-indigo-200/50 backdrop-blur sm:p-6 dark:border-slate-700/80 dark:bg-slate-900/90 dark:shadow-black/30">
      <h1 className="sr-only">Math Sprint</h1>
      <header className="flex items-center gap-2">
        <button
          aria-label="Quit game"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-lg text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
          onClick={() => {
            cancel();
            onQuit();
          }}
          onMouseEnter={() => {
            focus();
          }}
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>

        <div className="grid flex-1 grid-cols-3 gap-1.5 text-center">
          <div className="rounded-xl bg-slate-50 px-1 py-1.5 dark:bg-slate-800/70">
            <span className="block text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Score
            </span>
            <span
              className="block text-xl font-black text-slate-900 tabular-nums dark:text-white"
              data-testid="score"
            >
              {score}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 px-1 py-1.5 dark:bg-slate-800/70">
            <span className="block text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Streak
            </span>
            <span
              className="block text-xl font-black text-slate-900 tabular-nums dark:text-white"
              data-testid="streak"
            >
              <span aria-hidden="true">🔥</span> {streak}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 px-1 py-1.5 dark:bg-slate-800/70">
            <span className="block text-[0.6rem] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Time
            </span>
            <span
              aria-label={`${String(timeLeft)} seconds remaining`}
              className={`block text-xl font-black tabular-nums ${
                isLowTime
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-white'
              }`}
              role="timer"
            >
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </header>

      <div
        aria-hidden="true"
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-200 ${
            isLowTime ? 'bg-rose-500' : 'bg-indigo-500 dark:bg-indigo-400'
          }`}
          style={{ width: `${String(progress)}%` }}
        />
      </div>

      <section className="mt-3 rounded-3xl border border-slate-200 bg-white/80 px-4 py-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
        <p className="text-[0.65rem] font-bold tracking-[0.2em] text-indigo-500 uppercase dark:text-indigo-400">
          {difficulty} sprint
        </p>

        <div aria-atomic="true" aria-live="polite" className="mt-1">
          <Equation equation={equation} />
        </div>

        <div className="mt-3">
          <label className="sr-only" htmlFor="answer-input">
            Your answer
          </label>
          <input
            aria-describedby="answer-feedback"
            autoComplete="off"
            className="h-14 w-40 rounded-2xl border-2 border-slate-200 bg-white text-center text-3xl font-black text-slate-900 tabular-nums shadow-inner transition outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-400"
            id="answer-input"
            inputMode="none"
            onChange={(event) => {
              changeInput(event.target.value);
            }}
            placeholder="?"
            ref={inputRef}
            spellCheck={false}
            type="text"
            value={input}
          />
        </div>

        <p
          className={`mt-2 min-h-5 text-sm font-semibold ${feedbackContent.className}`}
          id="answer-feedback"
          role="status"
        >
          {feedbackContent.message}
        </p>
      </section>

      <div className="mt-3">
        <Keypad
          canBackspace={input.length > 0}
          onBackspace={handleBackspace}
          onDigit={handleDigit}
          onSkip={handleSkip}
        />
      </div>

      <p className="mt-3 hidden text-center text-[0.65rem] text-slate-400 sm:block dark:text-slate-500">
        Use your keyboard or tap the keypad
      </p>
    </main>
  );
}
