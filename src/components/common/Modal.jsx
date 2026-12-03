import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';

export default function Modal({ open, onClose, title, subtitle, children, footer, width = 'max-w-lg' }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose, open);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4">
      <div ref={ref} role="dialog" aria-modal="true" className={`card w-full ${width} max-h-[92vh] overflow-hidden rounded-b-none shadow-pop sm:rounded-card flex flex-col`}>
        <div className="flex items-start justify-between border-b border-sand px-6 py-4">
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-stone">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="btn-ghost -mr-2" aria-label="Close"><X size={18} /></button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-sand bg-ivory/60 px-6 py-3.5">{footer}</div>}
      </div>
    </div>
  );
}
