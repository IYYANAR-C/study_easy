import { Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Logo({ collapsed = false, light = false, className }) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className={cn(
          'h-9 w-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm',
          light ? 'bg-white text-brand-600' : 'bg-brand-gradient text-white shadow-[0_6px_16px_-6px_rgba(124,58,237,0.65)]'
        )}
      >
        <Sparkles className="h-5 w-5" />
      </div>
      {!collapsed && (
        <span
          className={cn(
            'text-lg font-extrabold font-display tracking-tight whitespace-nowrap',
            light ? 'text-white' : 'text-ink-primary'
          )}
        >
          Learn<span className={light ? 'text-brand-200' : 'text-brand-600'}> Easy</span>
        </span>
      )}
    </div>
  );
}
