import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../common/Card';
import SegmentedControl from '../common/SegmentedControl';
import ChartTooltip from '../charts/ChartTooltip';
import { leadTrends } from '../../data/mockData';
import { axisProps, brand } from '../../utils/theme';
import { formatNumber } from '../../utils/format';

const series = [
  { key: 'total', name: 'Total leads', color: brand.espresso },
  { key: 'new', name: 'New leads', color: brand.taupe },
  { key: 'converted', name: 'Converted', color: brand.stone },
];

export default function LeadAnalytics() {
  const [period, setPeriod] = useState('monthly');
  const [hidden, setHidden] = useState({});
  const data = leadTrends[period];
  const sum = (k) => data.reduce((a, d) => a + d[k], 0);

  return (
    <Card
      title="Lead Analytics"
      subtitle="Lead acquisition trend"
      action={<SegmentedControl value={period} onChange={setPeriod} options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }]} />}
    >
      <div className="mb-4 grid grid-cols-3 gap-3">
        {series.map((s) => (
          <button
            key={s.key}
            onClick={() => setHidden((h) => ({ ...h, [s.key]: !h[s.key] }))}
            className={`rounded-lg border px-3 py-2.5 text-left transition ${hidden[s.key] ? 'border-sand opacity-45' : 'border-sand bg-ivory/60 hover:border-taupe/60'}`}
            title="Toggle series"
          >
            <span className="flex items-center gap-1.5 text-[11px] text-stone">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.name}
            </span>
            <span className="mt-0.5 block text-lg font-semibold">{formatNumber(sum(s.key))}</span>
          </button>
        ))}
      </div>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
            <defs>
              {series.map((s) => (
                <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.color} stopOpacity={0.14} />
                  <stop offset="100%" stopColor={s.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid stroke={brand.sand} strokeDasharray="3 4" vertical={false} />
            <XAxis dataKey="label" {...axisProps} dy={8} />
            <YAxis {...axisProps} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: brand.sand }} />
            {series.map((s) =>
              hidden[s.key] ? null : (
                <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2} fill={`url(#g-${s.key})`} dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: '#FBF9F6' }} />
              )
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
