export type Tone = 'green' | 'red' | 'orange' | 'blue' | 'gray';

export interface StatusStyle {
  tone: Tone;
  label: string;
}

const TONES: Record<Tone, string> = {
  green: 'bg-green-100 text-green-700',
  red: 'bg-red-100 text-red-700',
  orange: 'bg-orange-100 text-orange-700',
  blue: 'bg-blue-100 text-blue-700',
  gray: 'bg-gray-100 text-gray-600',
};

/** A sensible default for call / job statuses. Pass your own map to override. */
export const CALL_STATUSES: Record<string, StatusStyle> = {
  COMPLETED: { tone: 'green', label: 'Connected' },
  CONNECTED: { tone: 'green', label: 'Connected' },
  NO_ANSWER: { tone: 'red', label: 'No answer' },
  MISSED: { tone: 'red', label: 'Missed' },
  FAILED: { tone: 'red', label: 'Failed' },
  BUSY: { tone: 'orange', label: 'Busy' },
  RINGING: { tone: 'blue', label: 'Ringing' },
  IN_PROGRESS: { tone: 'blue', label: 'In progress' },
  INITIATED: { tone: 'blue', label: 'Initiated' },
  CANCELLED: { tone: 'gray', label: 'Cancelled' },
};

/** "PENDING_PAYMENT" -> "Pending payment" for statuses not in the map. */
export function humanise(status: string): string {
  const s = status.replace(/_/g, ' ').toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export interface StatusPillProps {
  status: string;
  styles?: Record<string, StatusStyle>;
  className?: string;
}

/** A coloured pill for an enum-style status. Unknown statuses render grey, humanised. */
export function StatusPill({ status, styles = CALL_STATUSES, className = '' }: StatusPillProps) {
  const style = styles[status] || { tone: 'gray' as Tone, label: humanise(status) };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${TONES[style.tone]} ${className}`}>
      {style.label}
    </span>
  );
}

export default StatusPill;
