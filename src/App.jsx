import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import ModulePlaceholder from './pages/ModulePlaceholder';
import { allNav } from './components/layout/navConfig';
import { ToastProvider } from './components/common/Toast';
import { CRMProvider } from './context/CRMContext';

// Scope for each module still to be built (from the project brief).
const scope = {
  '/leads': ['Lead listing table', 'Search and filters', 'Add new lead form', 'Lead details view', 'Lead assignment', 'Status updates', 'Source tracking'],
  '/customers': ['Customer directory', 'Customer profile', 'Contact information', 'Previous enquiries', 'Purchase history', 'Communication history'],
  '/inbox': ['WhatsApp conversations', 'Facebook & Instagram enquiries', 'Website enquiries', 'Unified conversation view', 'Customer details panel'],
  '/calls': ['Call history', 'Incoming & outgoing calls', 'Missed calls', 'Call status', 'Assigned employee', 'Call notes'],
  '/products': ['Product catalogue', 'Categories', 'Specifications', 'Product images', 'Price information'],
  '/quotations': ['Quotation listing', 'Create quotation', 'Product selection', 'Quantity, pricing & discount', 'PDF preview'],
  '/orders': ['Order listing', 'Order details', 'Order status', 'Customer & product info', 'Order date'],
  '/follow-ups': ['Follow-up calendar', "Today's follow-ups", 'Overdue follow-ups', 'Upcoming reminders', 'Employee assignments'],
  '/reports': ['Lead reports', 'Sales reports', 'Conversion reports', 'Employee performance', 'Lead source reports'],
  '/ai-assistant': ['AI chat interface', 'Lead qualification summary', 'Lead scoring', 'Conversation summary', 'Suggested next actions'],
  '/settings': ['User profile', 'Team management', 'Role management', 'Notification preferences', 'General settings'],
  '/help': ['Help articles', 'Contact support', 'Keyboard shortcuts', 'Release notes'],
};

export default function App() {
  return (
    <ToastProvider>
      <CRMProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            {allNav.filter((n) => n.to !== '/').map((n) => (
              <Route key={n.to} path={n.to.slice(1)} element={<ModulePlaceholder title={n.label} icon={n.icon} features={scope[n.to]} />} />
            ))}
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </CRMProvider>
    </ToastProvider>
  );
}
