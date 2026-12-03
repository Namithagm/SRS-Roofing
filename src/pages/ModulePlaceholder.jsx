import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import Card from '../components/common/Card';
import { Skeleton } from '../components/common/EmptyState';

// Temporary screen for modules scheduled after Dashboard approval.
export default function ModulePlaceholder({ title, icon: Icon, features }) {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-stone">This module is next in line. It will be built on the same design system once the Dashboard is approved.</p>
        </div>
        <button onClick={() => navigate('/')} className="btn-secondary"><ArrowLeft size={16} />Back to Dashboard</button>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card title="Planned scope" className="lg:col-span-1">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-espresso text-taupe"><Icon size={20} /></div>
          <ul className="space-y-2.5">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-taupe" />{f}</li>
            ))}
          </ul>
        </Card>
        <Card title="Layout preview" subtitle="Loading skeleton component" className="lg:col-span-2">
          <div className="space-y-4">
            <div className="flex gap-3"><Skeleton className="h-9 flex-1" /><Skeleton className="h-9 w-28" /><Skeleton className="h-9 w-28" /></div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3"><Skeleton className="h-8 w-8 rounded-full" /><Skeleton className="h-4 flex-1" /><Skeleton className="h-4 w-24" /><Skeleton className="h-4 w-16" /></div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
