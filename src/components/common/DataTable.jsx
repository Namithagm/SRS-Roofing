import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EmptyState from './EmptyState';

// Reusable table: columns = [{ key, header, render?, className? }]
export default function DataTable({ columns, rows, pageSize = 5, empty, rowKey = 'id' }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const p = Math.min(page, pages - 1);
  const slice = rows.slice(p * pageSize, p * pageSize + pageSize);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-y border-sand bg-ivory/60">
              {columns.map((c) => <th key={c.key} className={`th ${c.className || ''}`}>{c.header}</th>)}
            </tr>
          </thead>
          <tbody>
            {slice.map((r) => (
              <tr key={r[rowKey]} className="border-b border-sand/60 transition-colors last:border-0 hover:bg-ivory/50">
                {columns.map((c) => <td key={c.key} className={`td ${c.className || ''}`}>{c.render ? c.render(r) : r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (empty || <EmptyState title="No records found" desc="Try adjusting your filters." />)}
      </div>
      {rows.length > pageSize && (
        <div className="flex items-center justify-between px-5 pt-4 text-xs text-stone">
          <span>Showing {p * pageSize + 1}–{Math.min(rows.length, (p + 1) * pageSize)} of {rows.length}</span>
          <div className="flex items-center gap-1">
            <button disabled={p === 0} onClick={() => setPage(p - 1)} className="btn-ghost disabled:opacity-30" aria-label="Previous page"><ChevronLeft size={16} /></button>
            {Array.from({ length: pages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)} className={`h-7 w-7 rounded-md text-xs font-medium ${i === p ? 'bg-espresso text-ivory' : 'hover:bg-taupe-soft'}`}>{i + 1}</button>
            ))}
            <button disabled={p === pages - 1} onClick={() => setPage(p + 1)} className="btn-ghost disabled:opacity-30" aria-label="Next page"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
