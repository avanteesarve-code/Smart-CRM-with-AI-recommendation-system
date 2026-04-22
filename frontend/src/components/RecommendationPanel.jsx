import { useEffect, useState } from "react";
import api from "../services/api.js";

export default function RecommendationPanel({ leads, selectedLeadId }) {
  const [stocks, setStocks] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStocks() {
      try {
        const response = await api.get("/stocks");
        setStocks(response.data);
        if (response.data[0]?.symbol) {
          setSelectedSymbol(response.data[0].symbol);
        }
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load stocks.");
      }
    }

    fetchStocks();
  }, []);

  async function handleGenerateRecommendation() {
    if (!selectedLeadId) {
      setError("Select a lead before generating a recommendation.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.post("/get-recommendation", {
        leadId: selectedLeadId,
        symbol: selectedSymbol
      });
      setRecommendation(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to generate recommendation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-panel rounded-[28px] border border-white/70 p-6 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink/50">AI engine</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Recommendation studio</h2>
        </div>
        <select
          className="rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-moss focus:ring-2 focus:ring-sky"
          value={selectedSymbol}
          onChange={(event) => setSelectedSymbol(event.target.value)}
        >
          {stocks.map((stock) => (
            <option key={stock.symbol} value={stock.symbol}>
              {stock.symbol} - {stock.company}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm leading-6 text-ink/70">
        Choose a lead and a stock, then combine customer readiness with market quality in one AI-backed decision.
      </p>

      <button
        className="mt-6 rounded-2xl bg-moss px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        type="button"
        onClick={handleGenerateRecommendation}
        disabled={loading || leads.length === 0}
      >
        {loading ? "Generating..." : "Generate recommendation"}
      </button>

      {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      {recommendation ? (
        <div className="mt-6 space-y-4">
          <div className="rounded-[24px] bg-ink px-5 py-5 text-white">
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">Decision</p>
            <h3 className="mt-2 font-display text-4xl">{recommendation.recommendation.decision}</h3>
            <p className="mt-3 text-sm text-white/80">{recommendation.recommendation.explanation}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Lead score</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{recommendation.recommendation.lead_score}</p>
            </div>
            <div className="rounded-[24px] bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Stock score</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{recommendation.recommendation.stock_score}</p>
            </div>
            <div className="rounded-[24px] bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-ink/50">Confidence</p>
              <p className="mt-2 text-3xl font-semibold text-ink">{recommendation.recommendation.confidence}%</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
