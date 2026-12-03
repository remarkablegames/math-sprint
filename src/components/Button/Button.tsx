import { twMerge } from 'tailwind-merge';
import { focus } from 'websfx';

const buttonBase =
  'cursor-pointer rounded-2xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-105';

const buttonVariants = {
  primary:
    'bg-indigo-600 text-white shadow-lg shadow-indigo-300/50 hover:bg-indigo-500 dark:bg-indigo-500 dark:shadow-indigo-900/40 dark:hover:bg-indigo-400',
  secondary:
    'border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-500 dark:hover:bg-slate-700',
  danger:
    'rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500 dark:hover:bg-rose-950/40 dark:hover:text-rose-400',
  segmented: 'border p-3 text-left active:scale-95',
  keypad:
    'border border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 active:scale-110 disabled:pointer-events-none disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-indigo-500 dark:hover:bg-slate-700',
} as const;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  onClick?: () => void;
}

export function Button({
  children,
  variant,
  className,
  onClick,
  ...props
}: ButtonProps) {
  const variantClass = variant ? buttonVariants[variant] : '';

  return (
    <button
      {...props}
      type="button"
      className={twMerge(buttonBase, variantClass, className)}
      onMouseEnter={() => {
        focus();
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
