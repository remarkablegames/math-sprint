import { cancel, focus, reaction, type } from 'websfx';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

const BUTTON_CLASS =
  'flex h-12 cursor-pointer touch-manipulation select-none items-center justify-center rounded-2xl border border-slate-200 bg-white font-bold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-95 disabled:pointer-events-none disabled:opacity-40 sm:h-14 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-indigo-500 dark:hover:bg-slate-700';

const DIGIT_CLASS = `${BUTTON_CLASS} text-xl`;

interface KeypadProps {
  canBackspace: boolean;
  onBackspace: () => void;
  onDigit: (digit: string) => void;
  onSkip: () => void;
}

export function Keypad({
  canBackspace,
  onBackspace,
  onDigit,
  onSkip,
}: KeypadProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {DIGITS.map((digit) => (
        <button
          className={DIGIT_CLASS}
          key={digit}
          onClick={() => {
            type();
            onDigit(digit);
          }}
          onMouseEnter={() => {
            focus();
          }}
          type="button"
        >
          {digit}
        </button>
      ))}

      <button
        aria-label="Delete last digit"
        className={DIGIT_CLASS}
        disabled={!canBackspace}
        onClick={() => {
          reaction();
          onBackspace();
        }}
        onMouseEnter={() => {
          focus();
        }}
        type="button"
      >
        ⌫
      </button>

      <button
        className={DIGIT_CLASS}
        onClick={() => {
          type();
          onDigit('0');
        }}
        onMouseEnter={() => {
          focus();
        }}
        type="button"
      >
        0
      </button>

      <button
        aria-label="Skip equation"
        className={`${BUTTON_CLASS} text-sm text-slate-500 dark:text-slate-300`}
        onClick={() => {
          cancel();
          onSkip();
        }}
        onMouseEnter={() => {
          focus();
        }}
        type="button"
      >
        Skip
      </button>
    </div>
  );
}
