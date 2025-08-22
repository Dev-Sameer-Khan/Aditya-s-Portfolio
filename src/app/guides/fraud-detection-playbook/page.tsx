"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Network, LineChart, ClipboardCheck, ArrowRight } from "lucide-react";

export default function FraudDetectionPlaybook() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Fraud Detection Playbook</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              Detect and prevent fraud in banking and payments with AI‑driven anomaly detection, device graphs, and real‑time alerts.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button size="lg">Download Full Playbook (PDF)</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button size="lg" variant="outline">Request Banking Demo</Button></Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Overview */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Overview</h2>
            <p className="text-foreground/80">
              This playbook provides a step‑by‑step framework for implementing AI‑powered fraud detection in banks, NBFCs, and fintechs. It blends
              entity resolution, device fingerprinting, and adaptive anomaly models to uncover hidden fraud rings and prevent financial losses.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Core Modules */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Core Modules</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <ModuleCard
              icon={<Network className="h-5 w-5" />}
              title="Entity Resolution & Device Graph"
              purpose="Link accounts, devices, and transactions to uncover hidden fraud networks."
              features={[
                "Merge multiple identities into a single entity profile",
                "Visual device graph showing account‑device relationships",
                "Detect account takeovers and synthetic identities",
              ]}
              note="Banking Note: Helps comply with RBI guidelines on fraud monitoring and reporting"
            />
            <ModuleCard
              icon={<LineChart className="h-5 w-5" />}
              title="Anomaly Detection with Feedback Loop"
              purpose="Identify suspicious patterns in real time and adapt over time."
              features={[
                "Streaming anomaly detection",
                "Machine learning models that evolve with feedback",
                "Reduce false positives while catching new fraud methods",
              ]}
              note="Banking Note: Supports RBI’s fraud risk management framework"
            />
            <ModuleCard
              icon={<ClipboardCheck className="h-5 w-5" />}
              title="Case Management & Investigations"
              purpose="Manage fraud alerts from detection to closure."
              features={[
                "Centralized case tracking dashboard",
                "Attach evidence, investigator notes, and decision outcomes",
                "Audit‑ready reporting for regulators",
              ]}
              note="Banking Note: Enables timely filing of Fraud Monitoring Returns to RBI"
            />
          </div>
        </Container>
      </section>

      {/* 4. Implementation Flow */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Implementation Flow</h2></div>
          <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 text-sm">
            {["Data Ingestion: Core banking, payments, cards","Entity Resolution: Unified profiles","Model Setup: Train & deploy anomalies","Alerting: Thresholds & routing","Investigation: Assign & document","Reporting: RBI‑compliant fraud reports"]
              .map((s) => (<li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>))}
          </ol>
        </Container>
      </section>

      {/* 5. Fraud Typologies Covered */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Fraud Typologies Covered</h2></div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-foreground/80">
            {["Synthetic identity creation","Collusive merchant fraud","Mule account networks","Account takeover attacks","ATM skimming and card fraud","Payment gateway abuse"]
              .map((t)=> (<li key={t} className="rounded-md border border-border bg-background/40 p-3 flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> {t}</li>))}
          </ul>
        </Container>
      </section>

      {/* 6. India‑Specific Compliance Mapping */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">India‑Specific Compliance Mapping</h2></div>
          <div className="overflow-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/40">
                  <th className="px-3 py-2 text-left">Module</th>
                  <th className="px-3 py-2 text-left">Applicable Regulation</th>
                  <th className="px-3 py-2 text-left">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { m: "Entity Resolution", r: "RBI Master Directions on KYC", p: "Identify linked accounts & devices" },
                  { m: "Anomaly Detection", r: "RBI Fraud Risk Management Framework", p: "Detect and flag suspicious transactions" },
                  { m: "Case Management", r: "RBI Fraud Monitoring Returns (FMR)", p: "Investigate and report within timelines" },
                ].map((row) => (
                  <tr key={row.m} className="border-b border-border/50">
                    <td className="px-3 py-2">{row.m}</td>
                    <td className="px-3 py-2">{row.r}</td>
                    <td className="px-3 py-2">{row.p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 7. Resources & Support */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SupportCard title="Guides" lines={["RBI Fraud Reporting Handbook","Payment Security Best Practices"]} />
            <SupportCard title="Templates" lines={["Investigation Checklist","FMR Reporting Template"]} />
            <SupportCard title="Support" lines={["Fraud Response Hotline","24/7 Analyst Chat"]} />
          </div>
        </Container>
      </section>

      {/* 8. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Stay Ahead of Fraudsters</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="/schedule-demo"><Button>Book a Fraud Detection Demo</Button></Link>
              <Link href="/docs" className="inline-flex"><Button variant="outline" className="gap-2">View Technical Docs <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function ModuleCard({ icon, title, purpose, features, note }: { icon: React.ReactNode; title: string; purpose: string; features: string[]; note: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-5">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">{icon}</span>
        <div className="min-w-0">
          <div className="font-semibold leading-tight">{title}</div>
          <div className="text-sm text-foreground/80">Purpose: {purpose}</div>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm text-foreground/80">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> {f}</li>
        ))}
      </ul>
      <div className="mt-3 text-xs text-foreground/70">{note}</div>
    </div>
  );
}

function SupportCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-5">
      <div className="font-medium mb-2">{title}</div>
      <ul className="text-sm text-foreground/80 space-y-1">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}




