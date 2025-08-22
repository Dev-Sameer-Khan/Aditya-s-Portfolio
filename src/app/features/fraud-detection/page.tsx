"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, Network, Bell, Timer, LineChart, CheckCircle2, Shield, PlugZap } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";

export default function FraudDetectionPage() {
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
              <h1 data-animate className="text-3xl sm:text-4xl font-semibold tracking-tight">Fraud Detection</h1>
              <p data-animate className="text-foreground/80">Graph and anomaly models expose synthetic identities and collusive behavior across accounts, devices, and channels.</p>
              <div data-animate className="flex gap-3">
                <Button size="lg">Get Started</Button>
                <Link href="/pricing"><Button size="lg" variant="outline" className="gap-2">View Docs <ArrowRight className="h-4 w-4" /></Button></Link>
              </div>
            </div>
            {/* Right: interactive preview mock */}
            <div data-animate className="rounded-xl border border-border bg-background/40 p-4">
              <div className="text-xs text-foreground/60 mb-2">Device-to-account graph</div>
              <div className="h-40 rounded bg-foreground/10 grid place-items-center text-xs text-foreground/60">Graph animation placeholder</div>
              <div className="mt-3 text-xs text-foreground/60">Alerts</div>
              <div className="space-y-1 text-sm">
                {["Synthetic ID cluster detected","Device reuse across 6 accounts","High-risk velocity transactions"].map((t)=> (
                  <div key={t} className="flex items-center gap-2"><Bell className="h-4 w-4 text-amber-400" /> {t}</div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* KPIs */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[{k:"Fraudulent Accounts Detected",v:"128"},{k:"Detection Accuracy",v:"99.1%"},{k:"Avg Investigation Time",v:"18 mins"},{k:"High-Risk Transactions Blocked",v:"₹26.4 Cr"}].map(({k,v}) => (
              <div key={k} className="rounded-md border border-border bg-background/40 p-4">
                <div className="text-xs text-foreground/60">{k}</div>
                <div className="text-xl font-semibold">{v}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Deep dive features */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DeepDive title="Entity Resolution & Device Graph" desc="Links accounts, devices, IPs, and identities to uncover hidden relationships." illustration="Network graph highlighting suspicious clusters." />
            <DeepDive title="Anomaly Detection with Feedback Loop" desc="Adaptive AI learns from investigator feedback to improve detection accuracy over time." illustration="Accuracy improvement chart with feedback iterations." />
            <DeepDive title="Case Management & Investigations" desc="Manage alerts, assign cases, and maintain an audit trail from detection to resolution." illustration="Investigator dashboard with alert queue and case details." />
          </div>
        </Container>
      </section>

      {/* Interactive demo simulation */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-5">
            <div className="text-sm font-medium mb-3">Simulation</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="rounded-md border border-border/70 p-3 text-sm hover:bg-background/50">View Suspicious Activity</button>
              <div className="rounded-md border border-border/70 p-3 text-sm">Filters applied: High-risk accounts</div>
              <div className="rounded-md border border-border/70 p-3 text-sm">Case: Connected devices and account history</div>
            </div>
          </div>
        </Container>
      </section>

      {/* Fraud lifecycle workflow */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
            {[
              "Data ingestion from accounts, devices, transactions",
              "Graph analysis + anomaly scoring",
              "Alert generation & risk classification",
              "Case assignment & investigation → Feedback to models",
            ].map((step,i)=> (
              <li key={i} className="rounded-md border border-border bg-background/40 p-4">{step}</li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Compliance & Integration */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InfoCard title="Compliance" lines={["PCI-DSS","AML/KYC ready"]} icon={<Shield className="h-5 w-5" />} />
            <InfoCard title="Integration" lines={["Core banking, CRM, investigation tools"]} icon={<PlugZap className="h-5 w-5" />} />
            <InfoCard title="APIs" lines={["Real-time alert endpoints"]} icon={<Network className="h-5 w-5" />} />
          </div>
        </Container>
      </section>

      {/* Case study */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-sm text-foreground/70 mb-2">Success Story</div>
            <div className="text-xl font-semibold">Indian private bank prevented ₹19 Cr in synthetic ID fraud in 60 days</div>
            <div className="text-sm text-foreground/70 mt-2">“Entity graph and anomaly scoring surfaced patterns we never saw before.”</div>
          </div>
        </Container>
      </section>

      {/* Sticky action footer */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Container>
          <div className="flex items-center justify-between py-3 gap-3">
            <div className="text-sm text-foreground/80">Ready to fight fraud?</div>
            <div className="flex items-center gap-2">
              <Button size="sm">Get Started</Button>
              <Link className="text-sm text-[var(--accent-green)] hover:underline" href="/pricing">View Docs</Link>
              <Link className="text-sm text-foreground/80 hover:underline" href="/schedule-demo">Schedule Live Fraud Detection Demo</Link>
            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}

function DeepDive({ title, desc, illustration }: { title: string; desc: string; illustration: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="font-medium mb-1">{title}</div>
      <div className="text-sm text-foreground/80 mb-3">{desc}</div>
      <div className="h-28 rounded bg-foreground/10 grid place-items-center text-xs text-foreground/60">{illustration}</div>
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


