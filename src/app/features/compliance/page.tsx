"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Gauge, Bell, ClipboardCheck, Smartphone, FileDown, CheckCircle2, PlugZap, Shield } from "lucide-react";
import { gsap } from "gsap";

export default function CompliancePage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(heroRef.current.querySelectorAll("[data-animate]")!, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" });
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div ref={heroRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h1 data-animate className="text-3xl sm:text-4xl font-semibold tracking-tight">Compliance Solutions</h1>
              <p data-animate className="text-foreground/80">AI-powered compliance modules to monitor, detect, and manage regulatory obligations with accuracy and speed.</p>
              <div data-animate className="flex gap-3">
                <Button size="lg">Get Started</Button>
                <Link href="/pricing"><Button size="lg" variant="outline" className="gap-2">View Docs <ArrowRight className="h-4 w-4" /></Button></Link>
              </div>
            </div>
            <div data-animate className="rounded-xl border border-border bg-background/40 p-4">
              <div className="grid grid-cols-2 gap-3">
                <Preview title="Risk scoring" content="Gauge + explainability" icon={<Gauge className="h-4 w-4" />} />
                <Preview title="Surveillance" content="Live alerts feed" icon={<Bell className="h-4 w-4" />} />
                <Preview title="Checklist" content="Progress & tasks" icon={<ClipboardCheck className="h-4 w-4" />} />
                <Preview title="Mobile" content="Scan & approve" icon={<Smartphone className="h-4 w-4" />} />
                <Preview title="Reporting" content="Templates & export" className="col-span-2" icon={<FileDown className="h-4 w-4" />} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Category Overview Grid */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <Tile
              title="AI-Based Membership Risk Scoring"
              desc="Make fast, accurate onboarding decisions with explainable AI. Blend internal and external signals to produce transparent, auditable risk scores."
              points={["Explainable features and reason codes","Bring-your-own data sources and weights","Model monitoring and drift alerts"]}
            />
            <Tile
              title="Real-Time Trade Surveillance"
              desc="Detect market manipulation instantly with streaming analytics. Continuously evaluate orders, fills, and positions against pattern libraries."
              points={["Streaming detection for spoofing/layering","Entity and strategy-level views","Noise-aware alert routing and SLAs"]}
            />
            <Tile
              title="Automated Compliance Checklist"
              desc="Dynamic, data-driven checklists that adapt as regulations change. Eliminate manual follow-ups with automated evidence capture."
              points={["Rule library and version control","Conditional steps and assignments","Evidence capture with audit trail"]}
            />
            <Tile
              title="Mobile-First Compliance Tools"
              desc="Capture attestations, approvals, and documents from anywhere. Offline-first apps sync when connectivity is restored."
              points={["iOS/Android with SSO","Push tasks and attestations","Mobile document scanner"]}
            />
            <Tile
              title="One-Click Regulatory Reporting"
              desc="Generate regulator-ready packages with a single click. Built-in validation, templates, and digital signatures."
              points={["Pre-built templates for major regimes","Automated validations and sign-off","Exports: PDF, CSV, and API"]}
            />
          </div>
        </Container>
      </section>

      {/* KPI Metrics Panel */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[{k:"Time Saved in Reporting",v:"42 hrs/month"},{k:"Reduction in Manual Errors",v:"67%"},{k:"Trade Alerts Investigated",v:"1,280"},{k:"Mobile Tasks Completed",v:"94%"}].map(({k,v}) => (
              <div key={k} className="rounded-md border border-border bg-background/40 p-4">
                <div className="text-xs text-foreground/60">{k}</div>
                <div className="text-xl font-semibold">{v}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Workflow Diagram */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-3 text-sm">
            {[
              "Onboard with AI Risk Scoring",
              "Monitor trades (Surveillance)",
              "Automated checklists (Audit-ready)",
              "Capture tasks on mobile",
              "Generate final reports",
            ].map((s,i)=> (
              <li key={i} className="rounded-md border border-border bg-background/40 p-4">{s}</li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Integration Section */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InfoCard title="Compatibility" lines={["CRMs, trading systems, RegTech APIs"]} icon={<PlugZap className="h-5 w-5" />} />
            <InfoCard title="Security" lines={["Secure, audit-ready data pipelines"]} icon={<Shield className="h-5 w-5" />} />
            <InfoCard title="Diagram" lines={["Integration points across modules"]} icon={<PlugZap className="h-5 w-5" />} />
          </div>
        </Container>
      </section>

      {/* Case Study */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-sm text-foreground/70 mb-2">Proof of Value</div>
            <div className="text-xl font-semibold">Indian brokerage reduced regulatory reporting time by 65% and avoided SEBI penalties</div>
            <div className="text-sm text-foreground/70 mt-2">“The compliance suite standardized our processes and cut manual work dramatically.”</div>
          </div>
        </Container>
      </section>

      {/* Persistent Footer CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Container>
          <div className="flex items-center justify-between py-3 gap-3">
            <div className="text-sm text-foreground/80">Stay compliant without slowing down operations.</div>
            <div className="flex items-center gap-2">
              <Button size="sm">Get Started</Button>
              <Link className="text-sm text-[var(--accent-green)] hover:underline" href="/pricing">View Docs</Link>
            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}

function Preview({ title, content, icon, className = "" }: { title: string; content: string; icon: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-md border border-border/70 p-3 ${className}`}>
      <div className="flex items-center gap-2 text-xs text-foreground/70 mb-1">{icon} {title}</div>
      <div className="h-20 rounded bg-foreground/10 grid place-items-center text-xs text-foreground/60">{content}</div>
    </div>
  );
}

function Tile({ title, desc, points }: { title: string; desc: string; points: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-5">
      <div className="font-semibold">{title}</div>
      <p className="mt-1 text-sm text-foreground/80">{desc}</p>
      <ul className="mt-3 text-sm text-foreground/80 space-y-1">
        {points.map((p)=> (
          <li key={p} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> {p}</li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <Button size="sm">Get Started</Button>
        <Link href="/pricing"><Button size="sm" variant="outline" className="gap-2">View Docs <ArrowRight className="h-4 w-4" /></Button></Link>
      </div>
    </div>
  );
}

function InfoCard({ title, lines, icon }: { title: string; lines: string[]; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="flex items-center gap-2 mb-1 text-foreground/90">
        {icon}
        <div className="font-medium">{title}</div>
      </div>
      <ul className="text-sm text-foreground/70 list-disc pl-5">
        {lines.map((l)=> (<li key={l}>{l}</li>))}
      </ul>
    </div>
  );
}


