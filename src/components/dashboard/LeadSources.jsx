import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../common/Card';
import ChartTooltip from '../charts/ChartTooltip';
import { leadSources } from '../../data/mockData';
import { chartRamp } from '../../utils/theme';
import { formatNumber } from '../../utils/format';

export default function LeadSources() {
  const [active, setActive] = useState(null);
  const total = leadSources.reduce((a, s) => a + s.value, 0);
  const focus = active !== null ? leadSources[active] : null;

  return (
    <Card title="Lead Sources" subtitle="Where enquiries originate">
      <div className="relative mx-auto h-[200px] max-w-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={leadSources} dataKey="value" nameKey="name" innerRadius={64} outerRadius={92} paddingAngle={1.5}
              stroke="#FBF9F6" strokeWidth={2}
              onMouseEnter={(_, i) => setActive(i)} onMouseLeave={() => setActive(null)}
            >
              {leadSources.map((s, i) => (
                <Cell key={s.name} fill={chartRamp[i]} opacity={active === null || active === i ? 1 : 0.35} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold">{formatNumber(focus ? focus.value : total)}</span>
          <span className="text-[11px] text-stone">{focus ? focus.name : 'Total enquiries'}</span>
        </div>
      </div>
      <ul className="mt-4 space-y-1">
        {leadSources.map((s, i) => (
          <li key={s.name}>
            <button
              onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}
              className={`flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] transition ${active === i ? 'bg-ivory' : ''}`}
            >
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: chartRamp[i], border: i > 4 ? '1px solid #DED5CA' : 'none' }} />
              <span className="flex-1 text-left">{s.name}</span>
              <span className="font-medium">{formatNumber(s.value)}</span>
              <span className="w-10 text-right text-xs text-stone">{((s.value / total) * 100).toFixed(0)}%</span>
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
