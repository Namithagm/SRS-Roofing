import { useMemo, useState } from 'react';
import { Phone, Check, CalendarX } from 'lucide-react';
import Card from '../common/Card';
import SegmentedControl from '../common/SegmentedControl';
import DataTable from '../common/DataTable';
import StatusBadge from '../common/StatusBadge';
import Avatar from '../common/Avatar';
import EmptyState from '../common/EmptyState';
import { followUps as seed } from '../../data/mockData';
import { formatDate, todayISO } from '../../utils/format';
import { useToast } from '../common/Toast';

const bucket = (d) => (d < todayISO() ? 'Overdue' : d === todayISO() ? 'Today' : 'Upcoming');

export default function FollowUpSchedule() {
  const toast = useToast();
  const [items, setItems] = useState(seed);
  const [tab, setTab] = useState('All');

  const counts = useMemo(() => items.reduce((a, f) => ({ ...a, [bucket(f.date)]: (a[bucket(f.date)] || 0) + 1 }), {}), [items]);
  const rows = items.filter((f) => tab === 'All' || bucket(f.date) === tab).sort((a, b) => a.date.localeCompare(b.date));

  const complete = (f) => { setItems((x) => x.filter((y) => y.id !== f.id)); toast(`Follow-up with ${f.customer} marked done`); };

  const columns = [
    { key: 'customer', header: 'Customer', render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: 'phone', header: 'Phone', render: (r) => <a href={`tel:${r.phone.replace(/\s/g, '')}`} className="text-stone hover:text-espresso">{r.phone}</a> },
    { key: 'status', header: 'Lead Status', render: (r) => <StatusBadge label={r.status} /> },
    { key: 'assignee', header: 'Assigned To', render: (r) => <span className="flex items-center gap-2"><Avatar name={r.assignee} size={24} />{r.assignee}</span> },
    {
      key: 'date', header: 'Follow-up Date',
      render: (r) => (
        <span className="flex items-center gap-2">
          {formatDate(r.date, { day: '2-digit', month: 'short' })}
          <StatusBadge label={bucket(r.date)} />
        </span>
      ),
    },
    { key: 'priority', header: 'Priority', render: (r) => <StatusBadge label={r.priority} dot /> },
    {
      key: 'action', header: 'Action', className: 'text-right',
      render: (r) => (
        <span className="flex justify-end gap-1">
          <button onClick={() => toast(`Calling ${r.customer}… (demo)`)} className="btn-ghost" title="Call" aria-label={`Call ${r.customer}`}><Phone size={15} /></button>
          <button onClick={() => complete(r)} className="btn-ghost" title="Mark done" aria-label={`Mark ${r.customer} done`}><Check size={15} /></button>
        </span>
      ),
    },
  ];

  return (
    <Card
      title="Follow-up Schedule"
      subtitle={`${counts.Overdue || 0} overdue · ${counts.Today || 0} today · ${counts.Upcoming || 0} upcoming`}
      action={<SegmentedControl value={tab} onChange={setTab} options={['All', 'Overdue', 'Today', 'Upcoming']} />}
      bodyClassName="px-0 pb-5 pt-4"
    >
      <DataTable columns={columns} rows={rows} pageSize={5} empty={<EmptyState icon={CalendarX} title="No follow-ups here" desc="Nothing scheduled in this view." />} />
    </Card>
  );
}
