import { useNavigate } from 'react-router-dom';
import { UserPlus, FilePlus2, CalendarDays } from 'lucide-react';
import KpiCard from '../components/dashboard/KpiCard';
import LeadAnalytics from '../components/dashboard/LeadAnalytics';
import LeadSources from '../components/dashboard/LeadSources';
import SalesPipeline from '../components/dashboard/SalesPipeline';
import FollowUpSchedule from '../components/dashboard/FollowUpSchedule';
import RecentEnquiries from '../components/dashboard/RecentEnquiries';
import SalesPerformance from '../components/dashboard/SalesPerformance';
import RecentActivities from '../components/dashboard/RecentActivities';
import { kpis, currentUser } from '../data/mockData';
import { greeting } from '../utils/format';
import { useCRM } from '../context/CRMContext';

const kpiRoutes = { total: '/leads', new: '/inbox', converted: '/leads', lost: '/leads', pending: '/follow-ups', sales: '/reports' };

export default function Dashboard() {
  const navigate = useNavigate();
  const { openAddLead } = useCRM();
  const date = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* A. Welcome */}
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-taupe">
            <CalendarDays size={13} />{date}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{greeting()}, {currentUser.name.split(' ')[0]}</h2>
          <p className="mt-1 text-sm text-stone">Here's an overview of your business performance today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={openAddLead} className="btn-secondary"><UserPlus size={16} />Quick Add Lead</button>
          <button onClick={() => navigate('/quotations')} className="btn-primary"><FilePlus2 size={16} />Create Quotation</button>
        </div>
      </section>

      {/* B. KPIs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((k) => <KpiCard key={k.id} kpi={k} onClick={() => navigate(kpiRoutes[k.id])} />)}
      </section>

      {/* C + D */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2"><LeadAnalytics /></div>
        <LeadSources />
      </section>

      {/* E */}
      <SalesPipeline />

      {/* F */}
      <FollowUpSchedule />

      {/* H + I */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2"><SalesPerformance /></div>
        <RecentActivities />
      </section>

      {/* G */}
      <RecentEnquiries />

      <p className="pb-2 text-center text-[11px] text-stone/70">SRS Roofing Smart CRM · Frontend prototype with sample data</p>
    </div>
  );
}
