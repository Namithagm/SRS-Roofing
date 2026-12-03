import { useState } from 'react';
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import { IndianRupee, PackageCheck, FileClock } from 'lucide-react';
import Card from '../common/Card';
import SegmentedControl from '../common/SegmentedControl';
import ChartTooltip from '../charts/ChartTooltip';
import Avatar from '../common/Avatar';
import { monthlySales, salesSummary, employeePerformance } from '../../data/mockData';
import { axisProps, brand } from '../../utils/theme';
import { formatINR } from '../../utils/format';

function Stat({ icon: Icon, label, value, note }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-sand bg-ivory/50 p-3.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-espresso text-taupe"><Icon size={16} /></span>
      <div className="min-w-0">
        <p className="text-[11.5px] text-stone">{label}</p>
        <p className="text-lg font-semibold leading-tight">{value}</p>
        <p className="truncate text-[11px] text-stone">{note}</p>
      </div>
    </div>
  );
}

export default function SalesPerformance() {
  const [range, setRange] = useState('12M');
  const data = range === '6M' ? monthlySales.slice(-6) : monthlySales;

  return (
    <Card title="Sales Performance" subtitle="Revenue in ₹ lakhs against monthly target" action={<SegmentedControl value={range} onChange={setRange} options={['6M', '12M']} />}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat icon={IndianRupee} label="Total Revenue (MTD)" value={formatINR(salesSummary.revenue, true)} note={`+${salesSummary.revenueChange}% vs last month`} />
        <Stat icon={PackageCheck} label="Confirmed Orders" value={salesSummary.confirmedOrders} note={`+${salesSummary.ordersChange}% vs last month`} />
        <Stat icon={FileClock} label="Pending Quotations" value={salesSummary.pendingQuotations} note={`${formatINR(salesSummary.quotationsValue, true)} awaiting decision`} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="h-[250px] xl:col-span-3">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={brand.sand} strokeDasharray="3 4" vertical={false} />
              <XAxis dataKey="month" {...axisProps} dy={8} />
              <YAxis {...axisProps} />
              <Tooltip content={<ChartTooltip formatter={(v) => `₹${v}L`} />} cursor={{ fill: '#F4EFE8' }} />
              <Bar dataKey="sales" name="Sales" fill={brand.espresso} radius={[4, 4, 0, 0]} maxBarSize={26} />
              <Line dataKey="target" name="Target" stroke={brand.taupe} strokeWidth={2} strokeDasharray="5 4" dot={false} type="monotone" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="xl:col-span-2">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-stone">Team this month</p>
          <ul className="space-y-3.5">
            {employeePerformance.map((e) => {
              const pct = Math.round((e.revenue / e.target) * 100);
              return (
                <li key={e.name}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name={e.name} size={28} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between text-[13px]">
                        <span className="font-medium">{e.name}</span>
                        <span className="font-semibold">{formatINR(e.revenue, true)}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ivory border border-sand/60">
                          <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 100 ? brand.espresso : brand.taupe }} />
                        </div>
                        <span className="w-20 text-right text-[11px] text-stone">{pct}% · {e.deals} deals</span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Card>
  );
}

