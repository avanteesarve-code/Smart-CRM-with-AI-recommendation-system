import { useEffect, useState } from "react";
import { BriefcaseBusiness, LineChart, LogOut, Users } from "lucide-react";
import api from "./services/api.js";
import LoginForm from "./components/LoginForm.jsx";
import StatCard from "./components/StatCard.jsx";
import LeadForm from "./components/LeadForm.jsx";
import LeadTable from "./components/LeadTable.jsx";
import DashboardCharts from "./components/DashboardCharts.jsx";
import RecommendationPanel from "./components/RecommendationPanel.jsx";

function getStoredAuth() {
  const token = localStorage.getItem("smartcrm_token");
  const user = localStorage.getItem("smartcrm_user");

  if (!token || !user) {
    return null;
  }

  return {
    token,
    user: JSON.parse(user)
  };
}

export default function App() {
  const [auth, setAuth] = useState(getStoredAuth);
  const [leads, setLeads] = useState([]);
  const [editingLead, setEditingLead] = useState(null);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth?.token) {
      return;
    }

    fetchLeads();
  }, [auth]);

  async function fetchLeads() {
    try {
      const response = await api.get("/get-leads");
      setLeads(response.data);
      if (!selectedLeadId && response.data[0]?._id) {
        setSelectedLeadId(response.data[0]._id);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load leads.");
    }
  }

  function handleAuthenticated(payload) {
    localStorage.setItem("smartcrm_token", payload.token);
    localStorage.setItem("smartcrm_user", JSON.stringify(payload.user));
    setAuth({
      token: payload.token,
      user: payload.user
    });
    setMessage("Welcome back. Your dashboard is ready.");
    setError("");
  }

  function handleLogout() {
    localStorage.removeItem("smartcrm_token");
    localStorage.removeItem("smartcrm_user");
    setAuth(null);
    setLeads([]);
    setEditingLead(null);
    setSelectedLeadId(null);
    setMessage("");
  }

  async function handleLeadSubmit(payload) {
    try {
      if (editingLead) {
        await api.put(`/leads/${editingLead._id}`, payload);
        setMessage("Lead updated successfully.");
      } else {
        await api.post("/add-lead", payload);
        setMessage("Lead created successfully.");
      }

      setEditingLead(null);
      setError("");
      await fetchLeads();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save lead.");
    }
  }

  async function handleDeleteLead(id) {
    try {
      await api.delete(`/leads/${id}`);
      setMessage("Lead removed from the pipeline.");
      setError("");
      if (selectedLeadId === id) {
        setSelectedLeadId(null);
      }
      await fetchLeads();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete lead.");
    }
  }

  const convertedCount = leads.filter((lead) => lead.status === "converted").length;
  const averageBudget = leads.length
    ? Math.round(leads.reduce((sum, lead) => sum + lead.budget, 0) / leads.length)
    : 0;

  if (!auth) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 py-12">
        <LoginForm onAuthenticated={handleAuthenticated} />
      </main>
    );
  }

  return (
    <main className="px-4 py-6 md:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="glass-panel rounded-[32px] border border-white/70 p-6 shadow-card md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-moss/70">Smart CRM</p>
              <h1 className="mt-3 max-w-3xl font-display text-4xl text-ink md:text-6xl">
                Customer intelligence meets stock recommendation confidence.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/70 md:text-base">
                Track your lead funnel, analyze investor readiness, and combine it with stock market signals from a dedicated AI recommendation engine.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-full bg-white/75 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-ink">{auth.user.name}</p>
                <p className="text-xs text-ink/60">{auth.user.email}</p>
              </div>
              <button
                className="rounded-full bg-ink p-3 text-white transition hover:bg-moss"
                type="button"
                onClick={handleLogout}
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <StatCard title="Active Leads" value={leads.length} helper="Current total records" accent="bg-moss" />
            <StatCard title="Converted" value={convertedCount} helper="Leads moved to success" accent="bg-ember" />
            <StatCard title="Avg Budget" value={averageBudget} helper="Average investor capacity" accent="bg-sky" />
          </div>
        </div>

        {message ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}
        {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <LeadForm
            onSubmit={handleLeadSubmit}
            editingLead={editingLead}
            onCancel={() => setEditingLead(null)}
          />
          <RecommendationPanel leads={leads} selectedLeadId={selectedLeadId} />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[24px] bg-white/75 p-5 shadow-card">
            <Users className="text-moss" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-ink/50">CRM flow</p>
            <p className="mt-2 text-sm text-ink/70">Capture and progress leads across the pipeline with editable customer profiles.</p>
          </div>
          <div className="rounded-[24px] bg-white/75 p-5 shadow-card">
            <LineChart className="text-ember" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-ink/50">Stock analysis</p>
            <p className="mt-2 text-sm text-ink/70">Use mock stock signals today and swap in live market APIs when you are ready.</p>
          </div>
          <div className="rounded-[24px] bg-white/75 p-5 shadow-card">
            <BriefcaseBusiness className="text-ink" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-ink/50">Decision engine</p>
            <p className="mt-2 text-sm text-ink/70">Combine lead score, stock score, and confidence into a business-friendly recommendation.</p>
          </div>
        </div>

        <div className="mt-8">
          <LeadTable
            leads={leads}
            onEdit={setEditingLead}
            onDelete={handleDeleteLead}
            selectedLeadId={selectedLeadId}
            onSelect={setSelectedLeadId}
          />
        </div>

        <div className="mt-8">
          <DashboardCharts leads={leads} />
        </div>
      </section>
    </main>
  );
}
