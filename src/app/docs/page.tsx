"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Globe } from "lucide-react";

export default function ApiDocsPage() {
  const [qsTab, setQsTab] = useState<"rest" | "ws">("rest");
  const [openAcc, setOpenAcc] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setOpenAcc((p) => ({ ...p, [k]: !p[k] }));

  return (
    <main>
      {/* 1. Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">API Documentation</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">Build, integrate, and scale with our fully documented REST and WebSocket APIs — designed for speed, security, and developer productivity.</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <a href="#rest" className="inline-flex"><Button size="lg" className="gap-2"><Code2 className="h-4 w-4" /> View REST API Docs</Button></a>
              <a href="#websocket" className="inline-flex"><Button size="lg" variant="outline" className="gap-2"><Globe className="h-4 w-4" /> View WebSocket API Docs</Button></a>
              <Link href="/login" className="inline-flex"><Button size="lg" variant="outline">Get API Key</Button></Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Overview */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Overview</h2>
            <p className="text-foreground/80">This documentation covers all available endpoints, authentication methods, data formats, and best practices for integrating with our platform. Updated regularly to reflect new features and deprecations.</p>
          </div>
        </Container>
      </section>

      {/* 3. Quick Start */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-2 text-sm">
              <button onClick={() => setQsTab("rest")} className={`rounded-full border px-3 py-1 ${qsTab === 'rest' ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)] border-[var(--accent-green)]/40' : 'border-border hover:bg-foreground/5'}`}>REST API</button>
              <button onClick={() => setQsTab("ws")} className={`rounded-full border px-3 py-1 ${qsTab === 'ws' ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)] border-[var(--accent-green)]/40' : 'border-border hover:bg-foreground/5'}`}>WebSocket API</button>
            </div>

            {qsTab === 'rest' && (
              <div id="rest" className="mt-6 space-y-3">
                <Step title="Sign Up">Get your API key from the Developer Portal</Step>
                <Step title="Authenticate">Use bearer token in request header</Step>
                <Step title="Make Your First Call">Example curl request</Step>
                <CodeBlock lang="bash">{`curl -X GET "https://api.regtech.example.com/v1/compliance/risk-score?member_id=12345" \
  -H "Authorization: Bearer {API_KEY}"`}</CodeBlock>
                <Step title="Check Response">JSON format with sample payload</Step>
                <CodeBlock lang="json">{`{
  "member_id": "12345",
  "risk_score": 0.82,
  "reason_codes": ["High transaction volume", "New device detected"]
}`}</CodeBlock>
              </div>
            )}

            {qsTab === 'ws' && (
              <div id="websocket" className="mt-6 space-y-3">
                <Step title="Connect">Establish connection to the streaming endpoint</Step>
                <Step title="Subscribe">Send subscription request for specific topics</Step>
                <Step title="Receive Events">Handle incoming JSON payloads in real time</Step>
                <CodeBlock lang="json">{`{
  "action": "subscribe",
  "topic": "fraud.alerts"
}`}</CodeBlock>
                <Step title="Response">Example event</Step>
                <CodeBlock lang="json">{`{
  "alert_id": "ALRT-9045",
  "type": "synthetic_identity",
  "severity": "high"
}`}</CodeBlock>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 4. API Categories */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl space-y-2">
            {[ 
              { k: 'auth', t: 'Authentication', d: 'Token-based, OAuth2, API Key Management' },
              { k: 'compliance', t: 'Compliance APIs', d: 'Risk Scoring, Trade Surveillance, Reporting' },
              { k: 'banking', t: 'Banking APIs', d: 'Fraud Detection, Transaction Analysis' },
              { k: 'ins_sme', t: 'Insurance & SME APIs', d: 'Parametric Triggers, Credit Scoring' },
              { k: 'expense', t: 'Expense Optimization APIs', d: 'Spend Classification, Benchmarking' },
              { k: 'utility', t: 'Utility APIs', d: 'Entity Resolution, Document Upload, Event Streaming' },
            ].map(({k,t,d}) => (
              <div key={k} className="rounded-lg border border-border bg-background/40">
                <button onClick={()=>toggle(k)} className="w-full text-left px-4 py-3 flex items-center justify-between">
                  <span className="font-medium">{t}</span>
                  <span className="text-xs text-foreground/60">{openAcc[k] ? 'Hide' : 'Show'}</span>
                </button>
                {openAcc[k] && (
                  <div className="px-4 pb-4 text-sm text-foreground/80">{d}</div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Examples */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6">
            <div>
              <div className="font-semibold mb-2">REST Example</div>
              <CodeBlock lang="bash">{`GET /v1/compliance/risk-score?member_id=12345
Authorization: Bearer {API_KEY}`}</CodeBlock>
              <div className="mt-2 text-sm">Response:</div>
              <CodeBlock lang="json">{`{
  "member_id": "12345",
  "risk_score": 0.82,
  "reason_codes": ["High transaction volume", "New device detected"]
}`}</CodeBlock>
            </div>
            <div>
              <div className="font-semibold mb-2">WebSocket Example</div>
              <CodeBlock lang="json">{`{
  "action": "subscribe",
  "topic": "fraud.alerts"
}`}</CodeBlock>
              <div className="mt-2 text-sm">Response:</div>
              <CodeBlock lang="json">{`{
  "alert_id": "ALRT-9045",
  "type": "synthetic_identity",
  "severity": "high"
}`}</CodeBlock>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Tools & SDKs */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {[ 'SDKs: Python, Node.js, Java, Go', 'Postman Collection: Prebuilt test requests', 'CLI Tool: Quick data queries & bulk uploads', 'Sandbox: Test APIs without affecting prod' ].map((t) => (
              <div key={t} className="rounded-lg border border-border bg-background/40 p-4">{t}</div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Rate Limits */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-3xl overflow-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/40">
                  <th className="px-3 py-2 text-left">Tier</th>
                  <th className="px-3 py-2 text-left">Requests / min</th>
                  <th className="px-3 py-2 text-left">Burst</th>
                </tr>
              </thead>
              <tbody>
                {[ {t:'Standard', r:'120', b:'240'}, {t:'Premium', r:'600', b:'1200'} ].map(({t,r,b}) => (
                  <tr key={t} className="border-b border-border/50">
                    <td className="px-3 py-2">{t}</td>
                    <td className="px-3 py-2">{r}</td>
                    <td className="px-3 py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 8. Changelog */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-3xl overflow-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/40">
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Change</th>
                </tr>
              </thead>
              <tbody>
                {[ {d:'Aug 2025', c:'Added SME Credit Scoring API endpoints'}, {d:'Jul 2025', c:'Introduced WebSocket streaming for fraud alerts'}, {d:'Jun 2025', c:'Deprecation notice: Legacy v1 Insurance endpoints'} ].map(({d,c}) => (
                  <tr key={d} className="border-b border-border/50">
                    <td className="px-3 py-2">{d}</td>
                    <td className="px-3 py-2">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 9. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Start Building Today</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="/login" className="inline-flex"><Button>Get API Key</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button variant="outline" className="gap-2">Join Developer Slack <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function Step({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div>
      <div className="font-medium">{title}</div>
      {children ? <div className="text-sm text-foreground/80">{children}</div> : null}
    </div>
  );
}

function CodeBlock({ lang, children }: { lang: string; children: string }) {
  return (
    <pre className="mt-2 rounded-lg border border-border bg-black/50 p-3 text-xs overflow-auto">
      <code>{children}</code>
    </pre>
  );
}




