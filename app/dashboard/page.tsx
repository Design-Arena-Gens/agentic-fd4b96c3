"use client";

import { useMemo, useState } from "react";

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [windowMin, setWindowMin] = useState(10);

  const now = useMemo(() => new Date().toLocaleString(), []);

  async function runDryRun() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/dispatch?dryRun=1&window=${windowMin}`, { cache: "no-store" });
      const json = await res.json();
      setResult(json);
    } catch (e: any) {
      setResult({ ok: false, error: e?.message || "Unknown error" });
    } finally {
      setLoading(false);
    }
  }

  async function runDispatch() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/dispatch?window=${windowMin}`, { cache: "no-store" });
      const json = await res.json();
      setResult(json);
    } catch (e: any) {
      setResult({ ok: false, error: e?.message || "Unknown error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="stack-lg">
      <section className="panel stack-md">
        <h2 style={{ margin: 0 }}>Scheduler Dashboard</h2>
        <p className="muted" style={{ marginTop: -6 }}>Local time: {now}</p>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <label className="label" style={{ margin: 0 }}>Window (minutes)</label>
          <input className="input" type="number" min={1} max={60} value={windowMin} onChange={(e) => setWindowMin(parseInt(e.target.value || "10", 10))} style={{ width: 120 }} />
          <button className="btn" onClick={runDryRun} disabled={loading}>Dry Run</button>
          <button className="btn success" onClick={runDispatch} disabled={loading}>Dispatch Now</button>
        </div>
      </section>

      <section className="panel">
        <h3 style={{ marginTop: 0 }}>Results</h3>
        <pre style={{ whiteSpace: "pre-wrap", background: "#0c1323", padding: 12, borderRadius: 8, border: "1px solid #26324a" }}>
{JSON.stringify(result, null, 2)}
        </pre>
      </section>
    </main>
  );
}

