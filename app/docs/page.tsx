export default function DocsPage() {
  return (
    <main className="stack-lg">
      <section className="panel stack">
        <h2 style={{ margin: 0 }}>Docs</h2>
        <p className="muted" style={{ marginTop: -6 }}>
          Configure environment variables to enable real message delivery and customize schedules.
        </p>
        <div>
          <h3>Environment</h3>
          <ul>
            <li><code>RESEND_API_KEY</code> and <code>RESEND_FROM_EMAIL</code> to enable email dispatch</li>
            <li><code>SLACK_WEBHOOK_URL</code> for Slack delivery</li>
            <li><code>TASK_CONFIG_JSON</code> to override associates, templates, and schedules</li>
          </ul>
        </div>
        <div>
          <h3>Vercel Cron</h3>
          <p>
            The production deployment uses Vercel Cron to invoke <code>/api/dispatch</code> every 15 minutes. You can adjust the schedule in <code>vercel.json</code>.
          </p>
        </div>
        <div>
          <h3>Dry Run</h3>
          <p>
            Use the Dashboard to perform a dry run and preview candidates without sending. The API also supports <code>?dryRun=1</code> and <code>?window=10</code>.
          </p>
        </div>
        <div>
          <h3>Customize</h3>
          <p>
            Provide a JSON object for <code>TASK_CONFIG_JSON</code> with arrays: <code>associates</code>, <code>taskTemplates</code>, and <code>schedules</code>. See defaults in <code>lib/config.ts</code>.
          </p>
        </div>
      </section>
    </main>
  );
}

