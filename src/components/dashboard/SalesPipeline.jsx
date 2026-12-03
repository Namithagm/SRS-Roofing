import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Card from '../common/Card';
import { pipelineStages } from '../../data/mockData';
import { formatINR } from '../../utils/format';

// Tonal steps from light to dark as leads progress; Lost is muted.
const tone = ['#EAE3DA', '#DED5CA', '#CBB8A6', '#B49A83', '#81776D', '#5E554E', '#34302D', '#D9D2C9'];

export default function SalesPipeline() {
  const [sel, setSel] = useState(null);
  const navigate = useNavigate();
  const open = pipelineStages.filter((s) => !['Completed', 'Lost'].includes(s.stage));
  const max = Math.max(...pipelineStages.map((s) => s.count));
  const openValue = open.reduce((a, s) => a + s.value, 0);

  return (
    <Card
      title="Sales Pipeline"
      subtitle={`${open.reduce((a, s) => a + s.count, 0)} active leads · ${formatINR(openValue, true)} in open value`}
      action={<button onClick={() => navigate('/leads')} className="btn-ghost text-xs">View leads <ArrowUpRight size={14} /></button>}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-8">
        {pipelineStages.map((s, i) => {
          const active = sel === i;
          const dark = i >= 4 && i <= 6;
          return (
            <button
              key={s.stage}
              onClick={() => setSel(active ? null : i)}
              className={`flex flex-col justify-between rounded-lg border p-3 text-left transition duration-200 ${active ? 'border-espresso ring-1 ring-espresso' : 'border-sand hover:border-taupe/60'}`}
            >
              <span className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-stone">
                <span className="text-stone/60">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <span className="mt-1 min-h-[34px] text-[12.5px] font-medium leading-tight">{s.stage}</span>
              <span className="mt-2 text-xl font-semibold">{s.count}</span>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ivory">
                <div className="h-full rounded-full transition-all" style={{ width: `${(s.count / max) * 100}%`, background: tone[i] , border: !dark && i < 2 ? '1px solid #CBB8A6' : 'none' }} />
              </div>
            </button>
          );
        })}
      </div>
      {sel !== null && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-sand bg-ivory/60 px-4 py-3 text-sm">
          <span><span className="font-semibold">{pipelineStages[sel].stage}</span> · {pipelineStages[sel].count} leads{pipelineStages[sel].value ? ` · ${formatINR(pipelineStages[sel].value)} estimated value` : ''}</span>
          <button onClick={() => navigate(`/leads?status=${encodeURIComponent(pipelineStages[sel].stage)}`)} className="btn-secondary py-1.5 text-xs">Open in Leads</button>
        </div>
      )}
    </Card>
  );
}
