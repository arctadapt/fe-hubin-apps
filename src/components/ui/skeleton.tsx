import type { CSSProperties } from 'react';

type SkeletonVariant = 'list' | 'metrics' | 'cards';

export function Skeleton({ variant = 'list', count = 3, label = 'Memuat data…' }: { variant?: SkeletonVariant; count?: number; label?: string }) {
  return <div className={`skeleton-group skeleton-${variant}`} role="status" aria-live="polite">
    <span className="sr-only">{label}</span>
    {Array.from({ length: count }, (_, index) => <div key={index} className="skeleton-item" aria-hidden="true">
      {variant !== 'metrics' && <span className="skeleton-shape" />}
      <div className="skeleton-lines"><span className="skeleton-line" style={{ '--line-width': `${index % 2 ? 78 : 92}%` } as CSSProperties} /><span className="skeleton-line short" /></div>
    </div>)}
  </div>;
}
