import { cn } from '../../utils/cn';

export function Skeleton({ className }) {
  return <div className={cn('skeleton-shimmer rounded-xl', className)} />;
}

export function DocumentCardSkeleton() {
  return (
    <div className="bg-white border border-surface-border rounded-2xl p-5 space-y-4">
      <div className="flex items-start gap-3">
        <Skeleton className="h-12 w-12 rounded-xl shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
      <div className="flex justify-between pt-1">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-8 w-24 rounded-xl" />
      </div>
    </div>
  );
}
