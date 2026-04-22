import { useState } from "react";
import { LockKeyhole, Mail } from "lucide-react";
import api from "../services/api.js";

const defaultCredentials = {
  email: "admin@smartcrm.ai",
  password: "Password123!"
};

export default function LoginForm({ onAuthenticated }) {
  const [formData, setFormData] = useState(defaultCredentials);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
  event.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await api.post("/api/auth/login", {
  email: formData.email.toLowerCase(), // ✅ FIX
  password: formData.password
});

    // 🔍 Debug (optional - remove later)
    console.log("LOGIN RESPONSE:", response.data);

    // ✅ Save token safely
    if (response.data?.token) {
      localStorage.setItem("smartcrm_token", response.data.token);
    } else {
      console.warn("No token received from backend");
    }

    // ✅ Continue login
    onAuthenticated(response.data);

  } catch (requestError) {
  console.error("FULL ERROR:", requestError);
  console.error("RESPONSE:", requestError.response);

  setError(
    requestError.response?.data?.message ||
    JSON.stringify(requestError.response?.data) ||
    "Unable to sign in."
  );
}
}

  return (
    <div className="glass-panel mx-auto w-full max-w-md rounded-[28px] border border-white/60 p-8 shadow-card">
      <p className="text-sm uppercase tracking-[0.35em] text-moss/70">Smart CRM</p>
      <h1 className="mt-3 font-display text-4xl text-ink">AI-guided relationship investing</h1>
      <p className="mt-4 text-sm leading-6 text-ink/70">
        Sign in to manage leads, score investor readiness, and generate stock recommendations.
      </p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
            <Mail size={16} />
            Email
          </span>
          <input
            className="w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none transition focus:border-moss focus:ring-2 focus:ring-sky"
            type="email"
            value={formData.email}
            onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
            <LockKeyhole size={16} />
            Password
          </span>
          <input
            className="w-full rounded-2xl border border-moss/15 bg-white/80 px-4 py-3 outline-none transition focus:border-moss focus:ring-2 focus:ring-sky"
            type="password"
            value={formData.password}
            onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
            required
          />
        </label>

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

        <button
          className="w-full rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Enter dashboard"}
        </button>
      </form>
    </div>
  );
}
