import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronsLeft, ChevronsRight, LogOut, X } from 'lucide-react';
import { mainNav, bottomNav } from './navConfig';
import Avatar from '../common/Avatar';
import { currentUser } from '../../data/mockData';
import { cn } from '../../utils/format';
import { useToast } from '../common/Toast';

function NavItem({ item, collapsed, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] transition-colors duration-200',
          collapsed && 'justify-center px-0',
          isActive ? 'bg-taupe/20 text-ivory font-medium' : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-taupe" />}
          <Icon size={18} strokeWidth={1.75} className={isActive ? 'text-taupe' : ''} />
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {!collapsed && item.badge && (
            <span className="rounded-full bg-taupe/25 px-1.5 text-[10px] font-semibold text-taupe">{item.badge}</span>
          )}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const navigate = useNavigate();
  const toast = useToast();
  const isCollapsed = collapsed && !mobileOpen;

  const logout = () => {
    toast('Signed out (demo). Redirecting to dashboard.');
    onMobileClose();
    navigate('/');
  };

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-espresso/40 lg:hidden" onClick={onMobileClose} />}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col bg-espresso text-ivory transition-all duration-300',
          isCollapsed ? 'w-[76px]' : 'w-[248px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Brand */}
        <div className={cn('flex h-[68px] items-center gap-3 border-b border-white/10 px-5', isCollapsed && 'justify-center px-0')}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-taupe/50 bg-taupe/15">
            {/* Logo placeholder: roof mark */}
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-taupe" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M3 11 12 4l9 7" /><path d="M6 10v9h12v-9" /><path d="M10 19v-5h4v5" />
            </svg>
          </div>
          {!isCollapsed && (
            <div className="leading-tight">
              <p className="text-[14px] font-bold tracking-[0.14em]">SRS ROOFING</p>
              <p className="text-[10px] font-medium tracking-[0.3em] text-taupe">SMART CRM</p>
            </div>
          )}
          <button onClick={onMobileClose} className="ml-auto text-ivory/60 hover:text-ivory lg:hidden" aria-label="Close menu"><X size={18} /></button>
        </div>

        {/* Main nav */}
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
          {!isCollapsed && <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/35">Workspace</p>}
          {mainNav.map((item) => (
            <NavItem key={item.to} item={item} collapsed={isCollapsed} onNavigate={onMobileClose} />
          ))}
        </nav>

        {/* Bottom */}
        <div className="space-y-0.5 border-t border-white/10 px-3 py-3">
          {bottomNav.map((item) => (
            <NavItem key={item.to} item={item} collapsed={isCollapsed} onNavigate={onMobileClose} />
          ))}
          <button
            onClick={onToggle}
            className={cn('hidden w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] text-ivory/65 transition hover:bg-white/5 hover:text-ivory lg:flex', isCollapsed && 'justify-center px-0')}
            title={isCollapsed ? 'Expand sidebar' : undefined}
          >
            {isCollapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
            {!isCollapsed && 'Collapse'}
          </button>
        </div>

        <div className={cn('flex items-center gap-3 border-t border-white/10 px-4 py-4', isCollapsed && 'flex-col px-0')}>
          <button onClick={() => { navigate('/settings'); onMobileClose(); }} className="flex min-w-0 flex-1 items-center gap-3 text-left" title="Profile">
            <Avatar name={currentUser.name} size={34} dark />
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium">{currentUser.name}</p>
                <p className="truncate text-[11px] text-ivory/50">{currentUser.role}</p>
              </div>
            )}
          </button>
          <button onClick={logout} className="rounded-md p-1.5 text-ivory/55 transition hover:bg-white/5 hover:text-ivory" aria-label="Logout" title="Logout">
            <LogOut size={17} />
          </button>
        </div>
      </aside>
    </>
  );
}
