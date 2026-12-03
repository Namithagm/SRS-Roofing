import { useRef, useState } from 'react';
import useClickOutside from '../../hooks/useClickOutside';
import { cn } from '../../utils/format';

// Generic dropdown: renders `trigger` (a function receiving {open}) and a list of items.
export default function Dropdown({ trigger, items, align = 'right', header, width = 'w-56' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((o) => !o)}>{trigger({ open })}</div>
      {open && (
        <div className={cn('card absolute top-12 z-50 py-1.5 shadow-pop', width, align === 'right' ? 'right-0' : 'left-0')}>
          {header}
          {items.map((it, i) =>
            it.divider ? (
              <div key={i} className="my-1.5 border-t border-sand" />
            ) : (
              <button
                key={it.label}
                onClick={() => { setOpen(false); it.onClick?.(); }}
                className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13px] text-espresso transition hover:bg-ivory"
              >
                {it.icon && <it.icon size={15} className="text-stone" />}
                <span className="flex-1">{it.label}</span>
                {it.hint && <span className="text-[11px] text-stone">{it.hint}</span>}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
