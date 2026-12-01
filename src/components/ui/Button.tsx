import { cn } from '@/lib/utils';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'inverted' | 'ghostOnDark';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  loading?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  loading = false,
  children,
  className,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const isInactive = Boolean(disabled || loading);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-md font-sans text-sm font-medium leading-none tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E4A73] disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:shrink-0';

  const variants = {
    primary: 'bg-[#2E4A73] text-white hover:bg-[#243d5f]',
    secondary:
      'border border-[#D5DBE6] bg-white text-[#26251E] hover:border-[#2E4A73] hover:bg-[#EEF1F6]',
    ghost: 'text-[#3f3d36] hover:bg-[#EEF1F6] hover:text-[#26251E]',
    inverted: 'border border-[#D5DBE6] bg-white text-[#26251E] hover:bg-[#EEF1F6]',
    ghostOnDark:
      'border border-white/25 text-white/90 hover:bg-white/10 hover:text-white',
  };

  const sizes = {
    sm: 'min-h-10 px-3.5 py-2',
    md: 'min-h-11 px-5 py-2.5',
    lg: 'min-h-12 px-6 py-3',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);
  const content = (
    <>
      {loading ? <LoadingSpinner /> : null}
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-disabled={isInactive || undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} disabled={isInactive} onClick={onClick} {...props}>
      {content}
    </button>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
