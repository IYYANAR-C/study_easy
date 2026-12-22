import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const VARIANTS = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-[0_6px_18px_-6px_rgba(124,58,237,0.55)] focus-visible:ring-brand-400',
  secondary:
    'bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-200/80 focus-visible:ring-brand-300',
  outline:
    'bg-white text-ink-primary border border-surface-border hover:bg-surface-muted hover:border-brand-200 focus-visible:ring-brand-300',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-muted hover:text-ink-primary focus-visible:ring-brand-200',
  danger:
    'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-300 shadow-sm',
  white:
    'bg-white text-brand-700 hover:bg-brand-50 shadow-soft border border-white/60 focus-visible:ring-white',
};

const SIZES = {
  xs: 'h-7 px-2.5 text-xs rounded-lg gap-1.5',
  sm: 'h-9 px-3.5 text-sm rounded-xl gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
  icon: 'h-9 w-9 p-0 rounded-xl',
  'icon-sm': 'h-8 w-8 p-0 rounded-lg',
};

export const Button = forwardRef(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-canvas',
        'disabled:opacity-55 disabled:pointer-events-none active:scale-[0.99]',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
      {children}
    </button>
  );
});
