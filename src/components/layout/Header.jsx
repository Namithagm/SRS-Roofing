import { useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Plus, ChevronDown, UserPlus, FileText, CalendarPlus, ContactRound, User, Settings, LogOut, CalendarDays } from 'lucide-react';
import NotificationPanel from './NotificationPanel';
import Dropdown from '../common/Dropdown';
import Avatar from '../common/Avatar';
import { allNav } from './navConfig';
import { currentUser, recentEnquiries, followUps } from '../../data/mockData';
import useClickOutside from '../../hooks/useClickOutside';
import { useToast } from '../common/Toast';
import { useCRM } from '../../context/CRMContext';

function GlobalSearch() {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const { leads } = useCRM();
  useClickOutside(ref, () => setOpen(false), open);

  const results = useMemo(() => {
    if (q.trim().length < 2) return [];
    const s = q.toLowerCase();
    const pool = [
      ...leads.map((l) => ({ label: l.name, meta: `Lead · ${l.product}`, to: '/leads' })),
      ...recentEnquiries.map((e) => ({ label: e.name, meta: `Enquiry · ${e.source}`, to: '/leads' })),
      ...followUps.map((f) => ({ label: f.customer, meta: `Follow-up · ${f.assignee}`, to: '/follow-ups' })),
      ...allNav.map((n) => ({ label: n.label, meta: 'Page', to: n.to })),
    ];
    const seen = new Set();
    return pool.filter((r) => r.label.toLowerCase().includes(s) && !seen.has(r.label + r.meta) && seen.add(r.label + r.meta)).slice(0, 7);
  }, [q, leads]);

  return (
    <div ref={ref} className="relative hidden w-full max-w-md md:block">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Search leads, customers, orders..."
        className="input pl-9 pr-12"
      />
      <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-sand px-1.5 text-[10px] text-stone">⌘K</kbd>
      {open && q.trim().length >= 2 && (
        <div className="card absolute left-0 right-0 top-12 z-50 py-1.5 shadow-pop">
          {results.length === 0 && <p className="px-4 py-3 text-sm text-stone">No matches for "{q}"</p>}
          {results.map((r, i) => (
            <button key={i} onClick={() => { navigate(r.to); setOpen(false); setQ(''); }} className="flex w-full items-center justify-between px-4 py-2 text-left hover:bg-ivory">
              <span className="text-sm">{r.label}</span>
              <span className="text-[11px] text-stone">{r.meta}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header({ onMenu }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const { openAddLead } = useCRM();
  const page = allNav.find((n) => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.to)));
  const title = page?.label || 'Dashboard';
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-ivory/90 backdrop-blur">
      <div className="flex h-[68px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button onClick={onMenu} className="btn-ghost lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
        <div className="min-w-0 shrink-0">
          <nav className="flex items-center gap-1.5 text-[11px] text-stone" aria-label="Breadcrumb">
            <span>SRS CRM</span><span>/</span><span className="text-espresso/80">{title}</span>
          </nav>
          <h1 className="truncate text-lg font-semibold leading-tight">{title}</h1>
        </div>

        <div className="flex flex-1 justify-center px-4"><GlobalSearch /></div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1.5 text-xs text-stone xl:flex"><CalendarDays size={14} />{today}</div>
          <Dropdown
            width="w-52"
            trigger={() => (
              <button className="btn-primary px-3 sm:px-4"><Plus size={16} /><span className="hidden sm:inline">Quick Add</span></button>
            )}
            items={[
              { label: 'New Lead', icon: UserPlus, onClick: openAddLead },
              { label: 'New Quotation', icon: FileText, onClick: () => navigate('/quotations') },
              { label: 'Schedule Follow-up', icon: CalendarPlus, onClick: () => navigate('/follow-ups') },
              { label: 'Add Customer', icon: ContactRound, onClick: () => navigate('/customers') },
            ]}
          />
          <NotificationPanel />
          <Dropdown
            header={
              <div className="border-b border-sand px-3.5 pb-2.5 pt-1.5">
                <p className="text-sm font-semibold">{currentUser.name}</p>
                <p className="text-xs text-stone">{currentUser.email}</p>
              </div>
            }
            trigger={({ open }) => (
              <button className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 transition hover:bg-taupe-soft">
                <Avatar name={currentUser.name} size={32} />
                <ChevronDown size={14} className={`hidden text-stone transition sm:block ${open ? 'rotate-180' : ''}`} />
              </button>
            )}
            items={[
              { label: 'My Profile', icon: User, onClick: () => navigate('/settings') },
              { label: 'Settings', icon: Settings, onClick: () => navigate('/settings') },
              { divider: true },
              { label: 'Logout', icon: LogOut, onClick: () => toast('Signed out (demo).') },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
