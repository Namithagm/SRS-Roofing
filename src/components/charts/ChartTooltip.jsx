export default function ChartTooltip({ active, payload, label, formatter = (v) => v }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-sand bg-card px-3 py-2 text-xs shadow-pop">
      {label && <p className="mb-1 font-semibold text-espresso">{label}</p>}
      {payload.map((p) => (
        <p key={p.dataKey || p.name} className="flex items-center gap-2 text-stone">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.payload?.fill }} />
          <span className="capitalize">{p.name}</span>
          <span className="ml-auto pl-3 font-semibold text-espresso">{formatter(p.value)}</span>
        </p>
      ))}
    </div>
  );
}
