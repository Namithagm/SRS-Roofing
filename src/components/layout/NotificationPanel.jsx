import { useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';
import { notifications as seed } from '../../data/mockData';
import EmptyState from '../common/EmptyState';

export default function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(seed);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);
  const unread = items.filter((n) => n.unread).length;

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="relative rounded-lg border border-sand bg-card p-2 text-stone transition hover:text-espresso" aria-label="Notifications">
        <Bell size={18} strokeWidth={1.75} />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-espresso px-1 text-[9px] font-bold text-ivory ring-2 ring-ivory">{unread}</span>
        )}
      </button>
      {open && (
        <div className="card absolute right-0 top-12 z-50 w-[340px] max-w-[calc(100vw-2rem)] shadow-pop">
          <div className="flex items-center justify-between border-b border-sand px-4 py-3">
            <p className="text-sm font-semibold">Notifications</p>
            <button
              onClick={() => setItems((x) => x.map((n) => ({ ...n, unread: false })))}
              className="flex items-center gap-1 text-xs text-stone hover:text-espresso disabled:opacity-40"
              disabled={!unread}
            >
              <CheckCheck size={14} /> Mark all read
            </button>
          </div>
          <ul className="max-h-[360px] overflow-y-auto">
            {items.length === 0 && <EmptyState icon={Bell} title="You're all caught up" />}
            {items.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => setItems((x) => x.map((y) => (y.id === n.id ? { ...y, unread: false } : y)))}
                  className="flex w-full gap-3 border-b border-sand/60 px-4 py-3 text-left transition last:border-0 hover:bg-ivory"
                >
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? 'bg-taupe' : 'bg-transparent'}`} />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[13px] ${n.unread ? 'font-semibold' : 'font-medium text-stone'}`}>{n.title}</span>
                    <span className="block truncate text-xs text-stone">{n.desc}</span>
                  </span>
                  <span className="text-[11px] text-stone">{n.time}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-sand px-4 py-2.5 text-center">
            <button onClick={() => setItems([])} className="text-xs font-medium text-stone hover:text-espresso">Clear all</button>
          </div>
        </div>
      )}
    </div>
  );
}
