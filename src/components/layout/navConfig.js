import {
  LayoutDashboard, Users, Contact, MessagesSquare, PhoneCall, Package, FileText,
  ShoppingCart, CalendarClock, BarChart3, Sparkles, Settings, LifeBuoy,
} from 'lucide-react';

export const mainNav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/leads', label: 'Leads', icon: Users, badge: 12 },
  { to: '/customers', label: 'Customers', icon: Contact },
  { to: '/inbox', label: 'Inbox', icon: MessagesSquare, badge: 5 },
  { to: '/calls', label: 'Calls', icon: PhoneCall },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/quotations', label: 'Quotations', icon: FileText },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/follow-ups', label: 'Follow-ups', icon: CalendarClock },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Sparkles },
];

export const bottomNav = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help & Support', icon: LifeBuoy },
];

export const allNav = [...mainNav, ...bottomNav];
