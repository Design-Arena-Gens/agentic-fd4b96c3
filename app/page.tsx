import Link from "next/link";

export default function Page() {
  return (
    <main className="stack-lg">
      <section className="panel stack-md">
        <h1 style={{ margin: 0 }}>Automation for Scheduled Work Dispatch</h1>
        <p className="muted" style={{ marginTop: -6 }}>
          Create schedules, define associates, and automatically dispatch tasks via cron.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <Link className="btn primary" href="/dashboard">Open Dashboard</Link>
          <Link className="btn" href="/docs">Read Docs</Link>
        </div>
      </section>

      <section className="grid">
        <div className="col-6">
          <div className="panel stack">
            <h3 style={{ margin: 0 }}>How it works</h3>
            <ul>
              <li>Define associates and delivery channels</li>
              <li>Configure daily/weekly schedules</li>
              <li>Vercel Cron triggers the dispatch endpoint</li>
              <li>Tasks are delivered via configured providers (email/Slack)</li>
            </ul>
          </div>
        </div>
        <div className="col-6">
          <div className="panel stack">
            <h3 style={{ margin: 0 }}>Fast start</h3>
            <ul>
              <li>Works out of the box with default demo data</li>
              <li>Add <span className="kbd">RESEND_API_KEY</span> or <span className="kbd">SLACK_WEBHOOK_URL</span> to enable real sending</li>
              <li>Customize via <span className="kbd">TASK_CONFIG_JSON</span></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

