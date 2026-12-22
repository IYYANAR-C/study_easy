import { cn } from '../../utils/cn';

export function Progress({ value = 0, className, barClassName, size = 'sm' }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        'w-full bg-surface-subtle rounded-full overflow-hidden',
        size === 'xs' ? 'h-1.5' : size === 'sm' ? 'h-2' : 'h-2.5',
        className
      )}
    >
      <div
        className={cn('h-full rounded-full bg-brand-gradient transition-all duration-500 ease-out', barClassName)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
