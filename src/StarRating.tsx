import { useState } from 'react';

export interface StarRatingProps {
  /** Current rating, 0..max */
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  /** Read-only unless an onChange is given. */
  onChange?: (value: number) => void;
  /** Accessible name, e.g. "Lead rating". */
  label?: string;
  className?: string;
}

const SIZES = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' };

function Star({ filled, className }: { filled: boolean; className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} ${filled ? 'text-yellow-400' : 'text-gray-300'}`}>
      <path
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z"
      />
    </svg>
  );
}

/**
 * 1..max star rating. Read-only by default; editable when onChange is set.
 * Editable mode is a radio group: arrow keys move, click or Enter picks,
 * clicking the current value clears it, and hovering previews.
 */
export function StarRating({ value, max = 5, size = 'sm', onChange, label = 'Rating', className = '' }: StarRatingProps) {
  const [hover, setHover] = useState<number | null>(null);
  const editable = !!onChange;
  const shown = hover ?? value;

  if (!editable) {
    return (
      <div className={`flex items-center gap-0.5 ${className}`} role="img" aria-label={`${label}: ${value} of ${max}`}>
        {Array.from({ length: max }, (_, i) => <Star key={i} filled={i < value} className={SIZES[size]} />)}
      </div>
    );
  }

  const pick = (n: number) => onChange!(n === value ? 0 : n);

  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      role="radiogroup"
      aria-label={label}
      onMouseLeave={() => setHover(null)}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            tabIndex={value === n || (value === 0 && n === 1) ? 0 : -1}
            onMouseEnter={() => setHover(n)}
            onClick={() => pick(n)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); onChange!(Math.min(max, value + 1)); }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); onChange!(Math.max(0, value - 1)); }
            }}
            className="p-0.5 rounded cursor-pointer transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <Star filled={i < shown} className={SIZES[size]} />
          </button>
        );
      })}
    </div>
  );
}

export default StarRating;
