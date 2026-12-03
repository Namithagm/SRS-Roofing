import { cn } from '../../utils/format';

// Subtle, on-brand tones. Status is also conveyed by text, never colour alone.
const tones = {
  neutral: 'bg-ivory text-stone border-sand',
  taupe: 'bg-taupe-soft text-[#7A6350] border-taupe-light',
  dark: 'bg-espresso text-ivory border-espresso',
  outline: 'bg-transparent text-espresso border-stone/40',
  muted: 'bg-sand/50 text-stone border-sand',
};

const statusTone = {
  New: 'neutral',
  Contacted: 'muted',
  'Requirement Collected': 'taupe',
  'Quotation Sent': 'taupe',
  Negotiation: 'outline',
  'Order Confirmed': 'dark',
  Completed: 'dark',
  Lost: 'muted',
  High: 'dark',
  Medium: 'taupe',
  Low: 'neutral',
  Overdue: 'dark',
  Today: 'taupe',
  Upcoming: 'neutral',
};

export default function StatusBadge({ label, tone, dot = false, className }) {
  const t = tones[tone || statusTone[label] || 'neutral'];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium', t, className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {label}
    </span>
  );
}
