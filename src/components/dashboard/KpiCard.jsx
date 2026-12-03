import * as Icons from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatINR, formatNumber } from '../../utils/format';

function Sparkline({ data }) {
  const w = 72, h = 26, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`).join(' ');
  return (
    <svg width={w} height={h} className="overflow-visible" aria-hidden>
      <polyline points={pts} fill="none" stroke="#B49A83" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={pts.split(' ').pop().split(',')[1]} r="2.5" fill="#34302D" />
    </svg>
  );
}

export default function KpiCard({ kpi, onClick }) {
  const Icon = Icons[kpi.icon] || Icons.Circle;
  const up = kpi.change >= 0;
  // For "inverse" metrics (lost leads, pending), a decrease is good.
  const good = kpi.inverse ? !up : up;
  const Trend = up ? TrendingUp : TrendingDown;

  return (
    <button onClick={onClick} className="card group flex flex-col p-5 text-left transition duration-200 hover:border-taupe/60 hover:shadow-pop">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-stone">{kpi.title}</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sand bg-ivory text-espresso transition group-hover:border-taupe/60 group-hover:text-taupe">
          <Icon size={16} strokeWidth={1.75} />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="text-[26px] font-semibold leading-none tracking-tight">
          {kpi.currency ? formatINR(kpi.value, true) : formatNumber(kpi.value)}
        </p>
        <Sparkline data={kpi.spark} />
      </div>
      <div className="mt-3 flex items-center gap-2 border-t border-sand/70 pt-3 text-[11.5px]">
        <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-semibold ${good ? 'bg-taupe-soft text-espresso' : 'bg-sand/60 text-stone'}`}>
          <Trend size={12} />{Math.abs(kpi.change)}%
        </span>
        <span className="truncate text-stone">{kpi.prev}</span>
      </div>
    </button>
  );
}
