import { cn } from '../../utils/format';

export default function SegmentedControl({ options, value, onChange, size = 'sm' }) {
  return (
    <div className="inline-flex rounded-lg border border-sand bg-ivory p-0.5" role="tablist">
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value;
        const l = typeof o === 'string' ? o : o.label;
        const active = v === value;
        return (
          <button
            key={v}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(v)}
            className={cn(
              'rounded-md font-medium transition-colors duration-200',
              size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm',
              active ? 'bg-card text-espresso shadow-soft border border-sand' : 'text-stone hover:text-espresso border border-transparent'
            )}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
