import { Button } from 'src/components/Button';
import { cancel, deselect, reaction } from 'websfx';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

const DIGIT_CLASS =
  'flex h-12 items-center justify-center font-bold text-xl sm:h-14';
const SKIP_CLASS = `${DIGIT_CLASS} text-sm text-slate-500 dark:text-slate-300`;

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
        <Button
          variant="keypad"
          className={DIGIT_CLASS}
          key={digit}
          onClick={() => {
            deselect();
            onDigit(digit);
          }}
        >
          {digit}
        </Button>
      ))}

      <Button
        variant="keypad"
        aria-label="Delete last digit"
        className={DIGIT_CLASS}
        disabled={!canBackspace}
        onClick={() => {
          reaction();
          onBackspace();
        }}
      >
        ⌫
      </Button>

      <Button
        variant="keypad"
        className={DIGIT_CLASS}
        onClick={() => {
          deselect();
          onDigit('0');
        }}
      >
        0
      </Button>

      <Button
        variant="keypad"
        aria-label="Skip equation"
        className={SKIP_CLASS}
        onClick={() => {
          cancel();
          onSkip();
        }}
      >
        Skip
      </Button>
    </div>
  );
}
