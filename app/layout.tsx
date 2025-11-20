export const metadata = {
  title: "Agentic Scheduler",
  description: "Automate scheduled work dispatch to associates"
};

import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <nav className="nav">
            <Link className="brand" href="/">Agentic Scheduler</Link>
            <div style={{ display: "flex", gap: 12 }}>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/docs">Docs</Link>
              <a href="https://agentic-fd4b96c3.vercel.app" target="_blank" rel="noreferrer">Prod</a>
            </div>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}

