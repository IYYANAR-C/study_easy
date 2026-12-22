import { cn } from '../../utils/cn';

const VARIANTS = {
  brand: 'bg-brand-100 text-brand-700 border-brand-200/70',
  soft: 'bg-brand-50 text-brand-700 border-brand-100',
  neutral: 'bg-surface-muted text-ink-secondary border-surface-border',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  warning: 'bg-amber-50 text-amber-700 border-amber-200/70',
  danger: 'bg-rose-50 text-rose-700 border-rose-200/70',
};

export function Badge({ className, variant = 'brand', dot = false, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap',
        VARIANTS[variant] || VARIANTS.brand,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'success' && 'bg-emerald-500',
            variant === 'warning' && 'bg-amber-500 animate-pulse',
            variant === 'danger' && 'bg-rose-500',
            (variant === 'brand' || variant === 'soft') && 'bg-brand-600',
            variant === 'neutral' && 'bg-ink-muted'
          )}
        />
      )}
      {children}
    </span>
  );
}
