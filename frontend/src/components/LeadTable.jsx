const statusColors = {
  new: "bg-sky text-ink",
  contacted: "bg-amber-100 text-amber-900",
  converted: "bg-emerald-100 text-emerald-900"
};

export default function LeadTable({ leads, onEdit, onDelete, selectedLeadId, onSelect }) {
  return (
    <div className="glass-panel overflow-hidden rounded-[28px] border border-white/70 shadow-card">
      <div className="border-b border-ink/5 px-6 py-5">
        <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Customer pipeline</p>
        <h2 className="mt-2 font-display text-3xl text-ink">Lead management</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/60 text-ink/60">
            <tr>
              <th className="px-6 py-4 font-medium">Lead</th>
              <th className="px-6 py-4 font-medium">Budget</th>
              <th className="px-6 py-4 font-medium">Interest</th>
              <th className="px-6 py-4 font-medium">Engagement</th>
              <th className="px-6 py-4 font-medium">Risk</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead._id}
                className={`border-t border-ink/5 transition ${
                  selectedLeadId === lead._id ? "bg-sky/30" : "hover:bg-white/40"
                }`}
              >
                <td className="px-6 py-4">
                  <button className="text-left" onClick={() => onSelect(lead._id)} type="button">
                    <p className="font-semibold text-ink">{lead.name}</p>
                    <p className="text-xs text-ink/60">{lead.email}</p>
                  </button>
                </td>
                <td className="px-6 py-4">{lead.budget}</td>
                <td className="px-6 py-4">{lead.interest}</td>
                <td className="px-6 py-4">{lead.engagement}</td>
                <td className="px-6 py-4 capitalize">{lead.risk_level}</td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[lead.status]}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      className="rounded-full border border-ink/10 px-3 py-2 text-xs font-semibold text-ink"
                      type="button"
                      onClick={() => onEdit(lead)}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-full bg-ink px-3 py-2 text-xs font-semibold text-white"
                      type="button"
                      onClick={() => onDelete(lead._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {leads.length === 0 ? (
              <tr>
                <td className="px-6 py-8 text-center text-ink/60" colSpan="7">
                  No leads yet. Add one to start building recommendations.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
