"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, BarChart3, PieChart, FileSpreadsheet, PlugZap, Building2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";

export default function ExpenseOptimizationPage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(heroRef.current.querySelectorAll("[data-animate]")!, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" });
  }, []);

  return (
    <main>
      {/* Hero / Header */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div ref={heroRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h1 data-animate className="text-3xl sm:text-4xl font-semibold tracking-tight">Expense Optimization</h1>
              <p data-animate className="text-foreground/80">Identify waste and optimize spend across desks and vendors with automated reconciliation and benchmarks.</p>
              <div data-animate className="flex gap-3">
                <Button size="lg">Get Started</Button>
                <Link href="/pricing"><Button size="lg" variant="outline" className="gap-2">View Docs <ArrowRight className="h-4 w-4" /></Button></Link>
              </div>
            </div>
            {/* Animated dashboard preview (placeholder) */}
            <div data-animate className="rounded-xl border border-border bg-background/40 p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-md border border-border/70 p-3">
                  <div className="text-xs text-foreground/60 mb-1">Spending variance alerts</div>
                  <div className="space-y-2">
                    {["Cloud Provider +38%","Market Data +12%","Travel -8%"].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm">
                        <Bell className="h-4 w-4 text-amber-400" /> {t}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-md border border-border/70 p-3">
                  <div className="text-xs text-foreground/60 mb-1">Benchmark comparison</div>
                  <div className="h-28 rounded bg-foreground/10 grid place-items-center text-xs text-foreground/60">Chart placeholder</div>
                </div>
                <div className="rounded-md border border-border/70 p-3 col-span-2">
                  <div className="text-xs text-foreground/60 mb-1">Automated allocation</div>
                  <div className="h-28 rounded bg-foreground/10 grid place-items-center text-xs text-foreground/60">Process animation placeholder</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* KPI tiles */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[{k:"Spend Saved This Quarter",v:"₹10.3 L"},{k:"Variance Alerts Triggered",v:"34"},{k:"Contract Renewals Optimized",v:"18%"},{k:"Allocation Accuracy",v:"96%"}].map(({k,v}) => (
              <div key={k} className="rounded-md border border-border bg-background/40 p-4">
                <div className="text-xs text-foreground/60">{k}</div>
                <div className="text-xl font-semibold">{v}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Feature deep-dive */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DeepDiveCard title="Spend Classification & Variance Alerts" icon={<BarChart3 className="h-5 w-5" />}>
              AI categorizes expenses, detects outliers, and sends instant alerts to relevant owners.
            </DeepDiveCard>
            <DeepDiveCard title="Contract Benchmarks & Renegotiation" icon={<Building2 className="h-5 w-5" />}>
              Benchmarks identify overpriced vendor contracts and suggest renegotiations.
            </DeepDiveCard>
            <DeepDiveCard title="Automated Allocation & Chargeback" icon={<PieChart className="h-5 w-5" />}>
              Automatically split expenses across teams, projects, and departments for accurate chargeback.
            </DeepDiveCard>
          </div>
        </Container>
      </section>

      {/* Interactive walkthrough (simulation) */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-5">
            <div className="text-sm font-medium mb-3">Try it: Upload a mock vendor invoice</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-md border border-border/70 p-4 grid place-items-center text-foreground/60 text-sm h-40">Drop invoice file here</div>
              <div className="rounded-md border border-border/70 p-4 text-sm">
                <div className="text-foreground/80 mb-2">Insights</div>
                <ul className="space-y-1 text-foreground/80">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> Cost anomaly detected (+24% vs last month)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> Similar vendors show 12–15% lower rates</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--accent-green)]" /> Suggest: Request volume discount & term adjustment</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Integration & workflow */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <IntegrationCard title="ERP & Finance" desc="Integrate with ERP, vendor management, and finance tools." icon={<PlugZap className="h-5 w-5" />} />
            <IntegrationCard title="APIs & Webhooks" desc="Automate ingestion and alerts with REST APIs and webhooks." icon={<FileSpreadsheet className="h-5 w-5" />} />
            <IntegrationCard title="Data Flow" desc="Invoices → Classification → Alerts → Reporting." icon={<BarChart3 className="h-5 w-5" />} />
          </div>
        </Container>
      </section>

      {/* Case study / ROI */}
      <section className="py-12 border-t border-border/60">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-sm text-foreground/70 mb-2">Case Study</div>
            <div className="text-xl font-semibold">Indian brokerage reduced vendor costs by 18% within 3 months</div>
            <div className="text-sm text-foreground/70 mt-2">“The automated variance alerts and benchmarks let us renegotiate faster and smarter.”</div>
          </div>
        </Container>
      </section>

      {/* Sticky action footer */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Container>
          <div className="flex items-center justify-between py-3 gap-3">
            <div className="text-sm text-foreground/80">Ready to optimize expenses?</div>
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

function DeepDiveCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="flex items-center gap-2 mb-2 text-foreground/90">
        {icon}
        <div className="font-medium">{title}</div>
      </div>
      <div className="text-sm text-foreground/80">{children}</div>
    </div>
  );
}

function IntegrationCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="flex items-center gap-2 mb-1 text-foreground/90">
        {icon}
        <div className="font-medium">{title}</div>
      </div>
      <div className="text-sm text-foreground/70">{desc}</div>
    </div>
  );
}


