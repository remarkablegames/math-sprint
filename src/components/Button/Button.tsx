import { focus } from 'websfx';

import { buttonBase, buttonVariants } from './Button.variants';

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
      className={`${buttonBase} ${variantClass} ${className ?? ''}`.trim()}
      onMouseEnter={() => {
        focus();
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
