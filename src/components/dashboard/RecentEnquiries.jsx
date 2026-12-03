import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Globe, MessageCircle, ThumbsUp, Camera, Phone, Footprints, MoreHorizontal } from 'lucide-react';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import { useCRM } from '../../context/CRMContext';
import { formatDate } from '../../utils/format';

export const sourceIcon = { Website: Globe, WhatsApp: MessageCircle, Facebook: ThumbsUp, Instagram: Camera, 'Phone Calls': Phone, 'Walk-ins': Footprints, 'Other Sources': MoreHorizontal };
const statuses = ['New', 'Contacted', 'Requirement Collected', 'Quotation Sent', 'Negotiation', 'Order Confirmed', 'Lost'];

export default function RecentEnquiries() {
  const { leads, updateLeadStatus } = useCRM();
  const navigate = useNavigate();

  return (
    <Card
      title="Recent Enquiries"
      subtitle="Latest across all channels"
      action={<button onClick={() => navigate('/leads')} className="btn-ghost text-xs">View all <ArrowUpRight size={14} /></button>}
      bodyClassName="px-0 pb-2 pt-4"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead>
            <tr className="border-y border-sand bg-ivory/60">
              {['Customer', 'Contact', 'Source', 'Product Interest', 'Date', 'Status'].map((h) => <th key={h} className="th">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {leads.slice(0, 6).map((e) => {
              const Icon = sourceIcon[e.source] || MoreHorizontal;
              return (
                <tr key={e.id} className="border-b border-sand/60 last:border-0 hover:bg-ivory/50">
                  <td className="td"><span className="flex items-center gap-2.5"><Avatar name={e.name} size={30} /><span><span className="block font-medium">{e.name}</span><span className="text-[11px] text-stone">{e.id}</span></span></span></td>
                  <td className="td"><span className="block">{e.phone}</span><span className="text-[11px] text-stone">{e.email || '—'}</span></td>
                  <td className="td"><span className="inline-flex items-center gap-1.5 text-stone"><Icon size={14} className="text-espresso" />{e.source}</span></td>
                  <td className="td">{e.product}</td>
                  <td className="td text-stone">{formatDate(e.date, { day: '2-digit', month: 'short' })}</td>
                  <td className="td">
                    <label className="sr-only" htmlFor={`st-${e.id}`}>Status</label>
                    <select
                      id={`st-${e.id}`}
                      value={e.status}
                      onChange={(ev) => updateLeadStatus(e.id, ev.target.value)}
                      className="cursor-pointer rounded-full border border-sand bg-ivory px-2.5 py-1 text-[11px] font-medium text-espresso focus:border-taupe focus:outline-none"
                    >
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

