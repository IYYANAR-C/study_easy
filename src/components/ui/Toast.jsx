import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '../../utils/cn';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  default: Info,
};

const STYLES = {
  success: 'border-emerald-200 bg-white text-emerald-700',
  error: 'border-rose-200 bg-white text-rose-700',
  info: 'border-brand-200 bg-white text-brand-700',
  default: 'border-surface-border bg-white text-brand-600',
};

export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none">
      <AnimatePresence initial={false}>
        {toasts.map((item) => {
          const Icon = ICONS[item.variant] || ICONS.default;
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl border shadow-elevated bg-white',
                STYLES[item.variant] || STYLES.default
              )}
            >
              <Icon className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink-primary">{item.title}</p>
                {item.description && (
                  <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{item.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(item.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-muted transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
