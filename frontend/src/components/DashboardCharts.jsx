import {
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export default function DashboardCharts({ leads }) {
  const statusMap = leads.reduce(
    (accumulator, lead) => {
      accumulator[lead.status] += 1;
      return accumulator;
    },
    { new: 0, contacted: 0, converted: 0 }
  );

  const statusData = Object.entries(statusMap).map(([name, value]) => ({ name, value }));
  const leadScoreData = leads.map((lead) => ({
    name: lead.name.split(" ")[0],
    readiness: Math.round((lead.budget * 0.4) + (lead.interest * 0.3) + (lead.engagement * 0.3))
  }));

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="glass-panel rounded-[28px] border border-white/70 p-6 shadow-card">
        <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Pipeline mix</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Lead status chart</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                fill="#1f5f4a"
                label
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-panel rounded-[28px] border border-white/70 p-6 shadow-card">
        <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Investor readiness</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Lead score chart</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={leadScoreData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9e5df" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="readiness" fill="#ff7a59" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
