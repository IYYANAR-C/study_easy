import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, rightElement, className, wrapperClassName, id, ...props },
  ref
) {
  const inputId = id || props.name;
  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="absolute left-3.5 h-4 w-4 text-ink-muted pointer-events-none" />
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full h-10 bg-white border border-surface-border rounded-xl text-sm text-ink-primary placeholder:text-ink-muted/80',
            'transition-all duration-150 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100',
            'disabled:bg-surface-muted disabled:opacity-60',
            Icon ? 'pl-10' : 'pl-3.5',
            rightElement ? 'pr-10' : 'pr-3.5',
            error && 'border-rose-400 focus:border-rose-500 focus:ring-rose-100',
            className
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-2.5 flex items-center">{rightElement}</div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
      {!error && hint && <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, error, className, wrapperClassName, id, ...props },
  ref
) {
  const areaId = id || props.name;
  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={areaId} className="block text-sm font-medium text-ink-primary mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        className={cn(
          'w-full p-3.5 bg-white border border-surface-border rounded-xl text-sm text-ink-primary placeholder:text-ink-muted/80',
          'transition-all duration-150 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 resize-none',
          error && 'border-rose-400 focus:border-rose-500 focus:ring-rose-100',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  );
});

export const Select = forwardRef(function Select(
  { label, className, wrapperClassName, id, children, ...props },
  ref
) {
  const selectId = id || props.name;
  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink-primary mb-1.5">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={cn(
          'w-full h-10 px-3.5 bg-white border border-surface-border rounded-xl text-sm text-ink-primary',
          'transition-all duration-150 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100',
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  );
});
