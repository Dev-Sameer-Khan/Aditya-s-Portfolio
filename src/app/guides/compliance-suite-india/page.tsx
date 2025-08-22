"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, ActivitySquare, ClipboardCheck, Smartphone, FileDown, ArrowRight } from "lucide-react";

export default function ComplianceSuiteIndiaGuide() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Compliance Suite Guide – India Edition</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              Master AI‑powered compliance for SEBI‑regulated entities, brokers, and fintechs. From onboarding to reporting, align with India’s
              evolving regulatory landscape.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button size="lg">Download Full Guide (PDF)</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button size="lg" variant="outline">Contact Compliance Advisor</Button></Link>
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
              This guide explains how to implement and operate the Compliance Suite tailored for India’s financial market ecosystem. It blends SEBI
              guidelines, RBI recommendations, and AI‑based automation to streamline surveillance, onboarding, reporting, and audit readiness.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Key Modules */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Key Modules</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <ModuleCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="AI‑Based Membership Risk Scoring"
              purpose="Accelerates onboarding with explainable AI models"
              features={[
                "Explainable features and reason codes",
                "Bring‑your‑own data sources and weights",
                "Model monitoring and drift alerts",
              ]}
              note="Compliance Note: Aligned with SEBI KYC & AML guidelines"
            />
            <ModuleCard
              icon={<ActivitySquare className="h-5 w-5" />}
              title="Real‑Time Trade Surveillance"
              purpose="Detects market manipulation and suspicious patterns"
              features={[
                "Streaming detection for spoofing/layering",
                "Entity and strategy level views",
                "Noise‑aware alert routing and SLAs",
              ]}
              note="Compliance Note: Meets SEBI’s market integrity monitoring rules"
            />
            <ModuleCard
              icon={<ClipboardCheck className="h-5 w-5" />}
              title="Automated Compliance Checklist"
              purpose="Ensures ongoing adherence to changing regulations"
              features={[
                "Rule library and version control",
                "Conditional steps and assignments",
                "Evidence capture with audit trail",
              ]}
              note="Compliance Note: Adaptable to SEBI and RBI circular updates"
            />
            <ModuleCard
              icon={<Smartphone className="h-5 w-5" />}
              title="Mobile‑First Compliance Tools"
              purpose="Enables on‑the‑go compliance management"
              features={[
                "iOS/Android with SSO",
                "Push tasks and attestations",
                "Mobile document scanner",
              ]}
              note="Compliance Note: Suitable for remote inspections and field audits"
            />
            <ModuleCard
              icon={<FileDown className="h-5 w-5" />}
              title="One‑Click Regulatory Reporting"
              purpose="Generates regulator‑ready reports instantly"
              features={[
                "Pre‑built templates for major regimes (SEBI, RBI, IRDAI)",
                "Automated validations and sign‑off",
                "Export to PDF, CSV, API",
              ]}
              note="Compliance Note: Matches regulator filing format requirements"
            />
          </div>
        </Container>
      </section>

      {/* 4. Implementation Flow */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Implementation Flow</h2></div>
          <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 text-sm">
            {["Initial Setup: Import rules & entity data","Integration: Connect trading/CRM/banking","Configuration: Scoring & alert thresholds","Training: Staff onboarding","Monitoring: Drift & anomaly checks","Audit & Reporting: One‑click exports"].map((s) => (
              <li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 5. India‑Specific Compliance Mapping */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">India‑Specific Compliance Mapping</h2></div>
          <div className="overflow-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/40">
                  <th className="px-3 py-2 text-left">Module</th>
                  <th className="px-3 py-2 text-left">Applicable Indian Regulation</th>
                  <th className="px-3 py-2 text-left">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { m: "Risk Scoring", r: "SEBI AML / KYC", p: "Fast, compliant onboarding" },
                  { m: "Trade Surveillance", r: "SEBI Prohibition of Fraudulent Practices", p: "Real‑time manipulation detection" },
                  { m: "Compliance Checklist", r: "RBI/SEBI Circulars", p: "Automated checklist adaptation" },
                  { m: "Mobile Tools", r: "RBI Inspection Guidelines", p: "Field audit readiness" },
                  { m: "Reporting", r: "SEBI, RBI, IRDAI", p: "Instant compliant submissions" },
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

      {/* 6. Resources & Support */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SupportCard title="Guides" lines={["SEBI AML Handbook","RBI FinTech Circular 2025"]} />
            <SupportCard title="Templates" lines={["Audit Checklist (India)","SEBI Reporting Template"]} />
            <SupportCard title="Support" lines={["Compliance Hotline (India)","24/7 Chat Support"]} />
          </div>
        </Container>
      </section>

      {/* 7. Bottom CTA Banner */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Stay SEBI‑Ready, Always</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="/schedule-demo"><Button>Book a Compliance Demo</Button></Link>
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




