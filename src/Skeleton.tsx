import type { ReactNode } from 'react';

/**
 * Loading placeholders shaped like the content they stand in for, so the page
 * doesn't jump when data arrives. aria-busy + a hidden label tell screen
 * readers what's happening; motion-safe: respects reduced-motion settings.
 */

export function Skeleton({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`motion-safe:animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`} />;
}

function Busy({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4, label = 'Loading table' }: { rows?: number; cols?: number; label?: string }) {
  return (
    <Busy label={label} className="space-y-3 p-4">
      <div className="flex gap-4">
        {Array.from({ length: cols }, (_, i) => <Skeleton key={i} className="h-4 flex-1" />)}
      </div>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="flex gap-4 items-center">
          {Array.from({ length: cols }, (_, c) => <Skeleton key={c} className="h-8 flex-1" />)}
        </div>
      ))}
    </Busy>
  );
}

export function CardSkeleton({ label = 'Loading' }: { label?: string }) {
  return (
    <Busy label={label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-3 w-24" />
    </Busy>
  );
}

export function WidgetSkeleton({ rows = 4, label = 'Loading' }: { rows?: number; label?: string }) {
  return (
    <Busy label={label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="h-5 w-36" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-16 rounded-md" />
          <Skeleton className="h-7 w-7 rounded-md" />
        </div>
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex gap-3 py-2">
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </Busy>
  );
}

export default Skeleton;
