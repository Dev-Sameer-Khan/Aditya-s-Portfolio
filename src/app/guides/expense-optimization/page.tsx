"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { CheckCircle2, BarChart3, Scale3D, FileText, ArrowRight } from "lucide-react";

export default function ExpenseOptimizationHandbook() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Expense Optimization Handbook</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              Reduce waste, improve vendor contracts, and track spending with AI‑powered reconciliation and benchmark insights.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button size="lg">Download Handbook (PDF)</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button size="lg" variant="outline">Schedule Optimization Demo</Button></Link>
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
              This handbook provides a step‑by‑step approach to streamlining enterprise expenses using AI‑driven tools for classification, benchmarking,
              and allocation. Learn how to automatically spot unnecessary spend, renegotiate contracts, and align costs with business goals.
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
              icon={<BarChart3 className="h-5 w-5" />}
              title="Spend Classification & Variance Alerts"
              purpose="Automatically categorize spend and highlight unusual patterns."
              features={[
                "AI‑powered spend categorization across desks, departments, and vendors",
                "Real‑time variance alerts for unusual cost spikes",
                "Dashboards for spend trend visualization",
              ]}
              note="Wealth/Finance Note: Enables accurate budgeting and proactive cost control"
            />
            <ModuleCard
              icon={<Scale3D className="h-5 w-5" />}
              title="Contract Benchmarks & Renegotiation"
              purpose="Compare current vendor contracts with market benchmarks to find savings opportunities."
              features={[
                "Market rate comparisons for similar vendors/services",
                "Automated alerts for renewal dates",
                "Renegotiation playbooks and templates",
              ]}
              note="Wealth/Finance Note: Helps achieve optimal vendor pricing without compromising service quality"
            />
            <ModuleCard
              icon={<FileText className="h-5 w-5" />}
              title="Automated Allocation & Chargeback"
              purpose="Allocate costs to the right departments and projects automatically."
              features={[
                "AI‑driven allocation rules based on usage patterns",
                "Department/project‑level cost tracking",
                "Automated chargeback reports for transparency",
              ]}
              note="Wealth/Finance Note: Improves accountability and cost attribution"
            />
          </div>
        </Container>
      </section>

      {/* 4. Implementation Flow */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Implementation Flow</h2></div>
          <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 text-sm">
            {["Data Collection: Connect ERP, accounting, procurement","Classification: Categorize & tag expenses","Variance Analysis: Identify anomalies & over‑spend","Benchmarking: Compare to industry standards","Renegotiation: Execute savings strategies","Allocation: Automate chargebacks"]
              .map((s) => (<li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>))}
          </ol>
        </Container>
      </section>

      {/* 5. Optimization Scenarios */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Optimization Scenarios Covered</h2></div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-foreground/80">
            {["Reducing redundant software licenses","Consolidating vendor contracts","Detecting seasonal spend anomalies","Cutting underutilized subscriptions","Aligning expenses with business performance"]
              .map((t)=> (<li key={t} className="rounded-md border border-border bg-background/40 p-3 flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> {t}</li>))}
          </ul>
        </Container>
      </section>

      {/* 6. Business Impact Metrics */}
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
                {[ {m:'Waste Reduction',i:'10–25% savings in year one'}, {m:'Vendor Savings',i:'5–15% through renegotiation'}, {m:'Process Efficiency',i:'50% faster expense reporting'} ].map(({m,i}) => (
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

      {/* 7. Resources & Support */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SupportCard title="Guides" lines={["Vendor Negotiation Handbook","AI Expense Management Guide"]} />
            <SupportCard title="Templates" lines={["Expense Audit Checklist","Savings Opportunity Tracker"]} />
            <SupportCard title="Support" lines={["Optimization Consultant Hotline","Finance Analyst Chat"]} />
          </div>
        </Container>
      </section>

      {/* 8. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Turn Insights into Savings</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="/schedule-demo"><Button>Start Expense Optimization</Button></Link>
              <Link href="/docs" className="inline-flex"><Button variant="outline" className="gap-2">View API Docs <ArrowRight className="h-4 w-4" /></Button></Link>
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




