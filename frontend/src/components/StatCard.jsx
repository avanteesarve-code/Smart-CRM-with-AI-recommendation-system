export default function StatCard({ title, value, helper, accent }) {
  return (
    <div className="glass-panel rounded-[24px] border border-white/70 p-5 shadow-card">
      <p className="text-xs uppercase tracking-[0.25em] text-ink/50">{title}</p>
      <p className="mt-3 text-3xl font-semibold text-ink">{value}</p>
      <div className="mt-4 flex items-center gap-3">
        <div className={`h-2 w-16 rounded-full ${accent}`} />
        <p className="text-sm text-ink/60">{helper}</p>
      </div>
    </div>
  );
}
