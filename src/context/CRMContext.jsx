import { createContext, useCallback, useContext, useState } from 'react';
import { recentEnquiries } from '../data/mockData';
import AddLeadModal from '../components/forms/AddLeadModal';
import { useToast } from '../components/common/Toast';

const CRMCtx = createContext(null);
export const useCRM = () => useContext(CRMCtx);

// Frontend-only state store. Replace with API calls once the backend exists.
export function CRMProvider({ children }) {
  const toast = useToast();
  const [leads, setLeads] = useState(recentEnquiries);
  const [addOpen, setAddOpen] = useState(false);

  const addLead = useCallback((lead) => {
    const id = `E-${2042 + Math.floor(Math.random() * 900)}`;
    setLeads((l) => [{ ...lead, id, date: new Date().toISOString().slice(0, 10), status: 'New' }, ...l]);
    toast(`Lead "${lead.name}" added`);
  }, [toast]);

  const updateLeadStatus = useCallback((id, status) => {
    setLeads((l) => l.map((x) => (x.id === id ? { ...x, status } : x)));
    toast(`Status updated to ${status}`);
  }, [toast]);

  const value = { leads, addLead, updateLeadStatus, openAddLead: () => setAddOpen(true) };

  return (
    <CRMCtx.Provider value={value}>
      {children}
      <AddLeadModal open={addOpen} onClose={() => setAddOpen(false)} onSubmit={addLead} />
    </CRMCtx.Provider>
  );
}
