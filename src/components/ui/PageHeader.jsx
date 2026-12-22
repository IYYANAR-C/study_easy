import { cn } from '../../utils/cn';

export function PageHeader({ title, description, badge, actions, className }) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6',
        className
      )}
    >
      <div>
        {badge && <div className="mb-2">{badge}</div>}
        <h1 className="text-2xl sm:text-[26px] font-bold font-display text-ink-primary tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-ink-muted mt-1 max-w-2xl">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}
