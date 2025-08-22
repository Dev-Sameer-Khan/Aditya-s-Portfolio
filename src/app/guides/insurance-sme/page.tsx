"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { CheckCircle2, CloudRain, Database, Scale3D, Activity, ArrowRight } from "lucide-react";

export default function InsuranceSMEGuide() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Insurance & SME: Parametric & Credit Scoring</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              Unlock smarter underwriting and lending with AI‑driven parametric triggers and transparent credit scoring tailored for SMEs.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button size="lg">Download Guide (PDF)</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button size="lg" variant="outline">Schedule Product Demo</Button></Link>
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
              This guide outlines next‑gen AI tools for the insurance and SME finance sectors. Learn how parametric models automate claim payouts based on
              predefined triggers, and how AI‑powered credit scoring improves SME lending accuracy and reduces default risk.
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
              icon={<CloudRain className="h-5 w-5" />}
              title="Parametric Insurance Engine"
              purpose="Enable instant, automated payouts for insured events using predefined data triggers."
              features={[
                "API integration with IoT, weather, and event data sources",
                "Transparent, rule‑based trigger definitions",
                "Event verification and instant payout execution",
              ]}
              note="Insurance Note: Ideal for weather‑related, commodity price, and operational risk policies"
            />
            <ModuleCard
              icon={<Scale3D className="h-5 w-5" />}
              title="SME Credit Scoring AI"
              purpose="Provide transparent, explainable lending decisions for small and medium enterprises."
              features={[
                "Combine financial history, transactional data, and alternative credit signals",
                "Explainable scorecards with reason codes",
                "Model monitoring for drift and bias detection",
              ]}
              note="SME Finance Note: Expands credit access for underserved businesses while controlling portfolio risk"
            />
            <ModuleCard
              icon={<Database className="h-5 w-5" />}
              title="Risk Data Fusion Layer"
              purpose="Aggregate multiple risk signals into one decision framework."
              features={[
                "Integrate proprietary and third‑party risk data",
                "Dynamic weight adjustment based on sector and region",
                "Real‑time portfolio‑level exposure tracking",
              ]}
              note="Cross‑Sector Note: Enables unified risk management across insurance and lending products"
            />
          </div>
        </Container>
      </section>

      {/* 4. Implementation Flow */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Implementation Flow</h2></div>
          <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 text-sm">
            {["Data Integration: APIs (weather, IoT, financial)","Trigger Setup: Parametric & scoring parameters","Model Training: Optimize with historical data","Live Monitoring: Continuous event/transaction tracking","Decision Execution: Instant payouts/approvals","Reporting: Compliance‑ready audit trails"]
              .map((s) => (<li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>))}
          </ol>
        </Container>
      </section>

      {/* 5. Business Impact Metrics */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Business Impact Metrics</h2></div>
          <div className="overflow-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/40">
                  <th className="px-3 py-2 text-left">Metric</th>
                  <th className="px-3 py-2 text-left">Target Impact</th>
                </tr>
              </thead>
              <tbody>
                {[ {m:'Claims Processing Time',i:'Reduce from weeks to minutes'}, {m:'Loan Approval Speed',i:'Cut from days to hours'}, {m:'Risk Exposure',i:'15–30% reduction via improved scoring accuracy'} ].map(({m,i}) => (
                  <tr key={m} className="border-b border-border/50">
                    <td className="px-3 py-2">{m}</td>
                    <td className="px-3 py-2">{i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 6. Use Case Scenarios */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Use Case Scenarios</h2></div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-foreground/80">
            {["Insurance: Automated weather‑triggered crop insurance payouts","SME Finance: Credit scoring for MSMEs using e‑commerce and payment data","Hybrid: Supply chain finance linked to shipment tracking data"]
              .map((t)=> (<li key={t} className="rounded-md border border-border bg-background/40 p-3 flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> {t}</li>))}
          </ul>
        </Container>
      </section>

      {/* 7. Resources & Support */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SupportCard title="Guides" lines={["Parametric Insurance Design Guide","SME Lending AI Playbook"]} />
            <SupportCard title="Templates" lines={["Trigger Setup Checklist","Credit Score Audit Template"]} />
            <SupportCard title="Support" lines={["Risk Model Consultant Hotline","Compliance Review Desk"]} />
          </div>
        </Container>
      </section>

      {/* 8. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Smarter Decisions, Faster Outcomes</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="/schedule-demo"><Button>Start with Parametric Insurance</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button variant="outline" className="gap-2">Explore SME Credit Scoring <ArrowRight className="h-4 w-4" /></Button></Link>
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




