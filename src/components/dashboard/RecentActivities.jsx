import { useState } from 'react';
import { UserPlus, PhoneOutgoing, FileText, CheckCircle2, PackageCheck } from 'lucide-react';
import Card from '../common/Card';
import { activities } from '../../data/mockData';

const icons = { lead: UserPlus, contact: PhoneOutgoing, quotation: FileText, followup: CheckCircle2, order: PackageCheck };
const more = [
  { id: 6, type: 'quotation', title: 'Quotation generated', desc: 'QT-1186 for Velan Textiles · ₹2,12,000', who: 'Arun V.', time: '5 hrs ago' },
  { id: 7, type: 'lead', title: 'New lead created', desc: 'Kavitha Builders via Website · PUF Panels', who: 'System', time: 'Yesterday' },
  { id: 8, type: 'order', title: 'Order confirmed', desc: 'Anand Poultry Farms · 1,800 sq.ft Colour Coated', who: 'Divya M.', time: 'Yesterday' },
];

export default function RecentActivities() {
  const [expanded, setExpanded] = useState(false);
  const list = expanded ? [...activities, ...more] : activities;

  return (
    <Card title="Recent Activity" subtitle="Team actions across the CRM">
      <ol className="relative">
        {list.map((a, i) => {
          const Icon = icons[a.type];
          return (
            <li key={a.id} className="relative flex gap-3.5 pb-5 last:pb-0">
              {i < list.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-sand" />}
              <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${a.type === 'order' ? 'border-espresso bg-espresso text-taupe' : 'border-sand bg-ivory text-espresso'}`}>
                <Icon size={14} />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[13px] font-medium">{a.title}</p>
                  <span className="shrink-0 text-[11px] text-stone">{a.time}</span>
                </div>
                <p className="truncate text-xs text-stone">{a.desc}</p>
                <p className="mt-0.5 text-[11px] text-stone/80">by {a.who}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <button onClick={() => setExpanded((e) => !e)} className="btn-secondary mt-4 w-full justify-center py-1.5 text-xs">
        {expanded ? 'Show less' : 'Load more activity'}
      </button>
    </Card>
  );
}
