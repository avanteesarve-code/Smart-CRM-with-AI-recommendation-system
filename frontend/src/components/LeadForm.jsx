import { useEffect, useState } from "react";

const initialState = {
  name: "",
  email: "",
  budget: 50,
  interest: 50,
  engagement: 50,
  risk_level: "medium",
  status: "new"
};

export default function LeadForm({ onSubmit, editingLead, onCancel }) {
  const [formData, setFormData] = useState(editingLead || initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData(editingLead || initialState);
  }, [editingLead]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      await onSubmit({
        ...formData,
        budget: Number(formData.budget),
        interest: Number(formData.interest),
        engagement: Number(formData.engagement)
      });

      if (!editingLead) {
        setFormData(initialState);
      }
    } finally {
      setLoading(false);
    }
  }

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="glass-panel rounded-[28px] border border-white/70 p-6 shadow-card" onSubmit={handleSubmit}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Lead workspace</p>
          <h2 className="mt-2 font-display text-3xl text-ink">
            {editingLead ? "Update lead" : "Add new lead"}
          </h2>
        </div>
        {editingLead ? (
          <button
            className="rounded-full border border-ink/10 px-4 py-2 text-sm text-ink/70"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          className="rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
          placeholder="Full name"
          value={formData.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
        />
        <input
          className="rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
          placeholder="Email address"
          type="email"
          value={formData.email}
          onChange={(event) => updateField("email", event.target.value)}
          required
        />
        <label className="text-sm text-ink/70">
          Budget
          <input
            className="mt-2 w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
            type="number"
            min="0"
            max="100"
            value={formData.budget}
            onChange={(event) => updateField("budget", event.target.value)}
            required
          />
        </label>
        <label className="text-sm text-ink/70">
          Interest
          <input
            className="mt-2 w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
            type="number"
            min="0"
            max="100"
            value={formData.interest}
            onChange={(event) => updateField("interest", event.target.value)}
            required
          />
        </label>
        <label className="text-sm text-ink/70">
          Engagement
          <input
            className="mt-2 w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
            type="number"
            min="0"
            max="100"
            value={formData.engagement}
            onChange={(event) => updateField("engagement", event.target.value)}
            required
          />
        </label>
        <label className="text-sm text-ink/70">
          Risk level
          <select
            className="mt-2 w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
            value={formData.risk_level}
            onChange={(event) => updateField("risk_level", event.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="text-sm text-ink/70 md:col-span-2">
          Lead status
          <select
            className="mt-2 w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none focus:border-moss focus:ring-2 focus:ring-sky"
            value={formData.status}
            onChange={(event) => updateField("status", event.target.value)}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
          </select>
        </label>
      </div>

      <button
        className="mt-6 rounded-2xl bg-ember px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={loading}
      >
        {loading ? "Saving..." : editingLead ? "Update lead" : "Create lead"}
      </button>
    </form>
  );
}
