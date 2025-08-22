"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { HelpCircle, LineChart, Shield, Landmark, Umbrella, Building2, PlayCircle, X, ChevronRight, ChevronLeft } from "lucide-react";

export default function DemoPage() {
  return (
    <main className="min-h-[100dvh]">
      <HeroSection />
      <EnvironmentPreview />
      <FeatureCallouts />
      <ActionFooter />
    </main>
  );
}

function ComplianceEnvironment() {
  return (
    <>
      {/* KPI highlight bar for compliance */}
      <div className="border-b border-border/60 bg-background/60 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <KPI label="Compliance Health Score" value="96%" />
        <KPI label="Alerts This Month" value="12" />
        <KPI label="Workflows Running" value="8" />
        <KPI label="Audit Readiness Saved" value="22h/mo" />
      </div>

      {/* Clickable cards */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <ModuleCard title="View Alerts Feed" desc="See insider trading and surveillance alerts" cta="Open Alerts" />
        <ModuleCard title="Open Workflow Builder" desc="Drag‑and‑drop KYC & AML flows" cta="Launch Builder" />
        <ModuleCard title="Generate Sample Audit Report" desc="Create a regulator‑ready PDF" cta="Generate Report" />
      </div>

      {/* Onboarding overlay content tailored to compliance */}
      <ComplianceOnboardingOverlay />
    </>
  );
}

function BankingEnvironment() {
  return (
    <>
      {/* KPI highlight bar for banking */}
      <div className="border-b border-border/60 bg-background/60 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <KPI label="Total Deposits" value="₹82.4 Cr" />
        <KPI label="Active Customers" value="25,430" />
        <KPI label="Payments Today" value="₹4.8 Cr" />
        <KPI label="Avg Payment Speed" value="1.4s" />
      </div>

      {/* Clickable cards */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <ModuleCard title="View Transaction History" desc="See recent account activity" cta="Open History" />
        <ModuleCard title="Initiate Payment" desc="Send a sandbox transfer" cta="Start Payment" />
        <ModuleCard title="Check Loan Applications" desc="Review pending applications" cta="Open Loans" />
      </div>

      {/* Guided onboarding overlay for banking */}
      <BankingOnboardingOverlay />
    </>
  );
}

function BankingOnboardingOverlay() {
  const [step, setStep] = useState<number | null>(1);
  const next = () => setStep((s) => (s && s < 4 ? s + 1 : null));
  const prev = () => setStep((s) => (s && s > 1 ? s - 1 : s));
  const skip = () => setStep(null);

  if (step == null) return null;

  const tips: Record<number, { title: string; body: string }> = {
    1: { title: "Here’s your Banking Overview", body: "See deposits, loans, and active users." },
    2: { title: "Try initiating a payment", body: "Use the sandbox to send a test transfer." },
    3: { title: "Explore Loan Management", body: "Approve or reject a sample application." },
    4: { title: "View Analytics", body: "Understand customer trends over time." },
  };

  return (
    <div className="absolute inset-0 bg-black/40 grid place-items-center z-10">
      <div className="w-[92vw] max-w-xl rounded-lg border border-border bg-background/95 backdrop-blur p-5 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-semibold">{tips[step].title}</div>
            <div className="text-sm text-foreground/80 mt-1">{tips[step].body}</div>
          </div>
          <Button size="sm" variant="outline" onClick={skip}><X className="h-4 w-4" /></Button>
        </div>
        <div className="flex items-center justify-between pt-4">
          <Button size="sm" variant="outline" onClick={prev} disabled={step === 1} className="gap-1"><ChevronLeft className="h-4 w-4" /> Back</Button>
          <div className="text-xs text-foreground/60">Step {step} of 4</div>
          <Button size="sm" onClick={next} className="gap-1">Next <ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}
function ComplianceOnboardingOverlay() {
  const [step, setStep] = useState<number | null>(1);
  const next = () => setStep((s) => (s && s < 4 ? s + 1 : null));
  const prev = () => setStep((s) => (s && s > 1 ? s - 1 : s));
  const skip = () => setStep(null);

  if (step == null) return null;

  const tips: Record<number, { title: string; body: string }> = {
    1: { title: "Here’s your Compliance Overview", body: "Get a high‑level snapshot of regulatory health." },
    2: { title: "Explore the Workflow Builder", body: "Automate KYC, AML, and reporting with drag‑and‑drop tools." },
    3: { title: "Check the Alerts Feed", body: "See how AI flags suspicious activities for review." },
    4: { title: "Export a sample audit report", body: "Generate a PDF that’s regulator‑ready." },
  };

  return (
    <div className="absolute inset-0 bg-black/40 grid place-items-center z-10">
      <div className="w-[92vw] max-w-xl rounded-lg border border-border bg-background/95 backdrop-blur p-5 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-semibold">{tips[step].title}</div>
            <div className="text-sm text-foreground/80 mt-1">{tips[step].body}</div>
          </div>
          <Button size="sm" variant="outline" onClick={skip}><X className="h-4 w-4" /></Button>
        </div>
        <div className="flex items-center justify-between pt-4">
          <Button size="sm" variant="outline" onClick={prev} disabled={step === 1} className="gap-1"><ChevronLeft className="h-4 w-4" /> Back</Button>
          <div className="text-xs text-foreground/60">Step {step} of 4</div>
          <Button size="sm" onClick={next} className="gap-1">Next <ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}
function HeroSection() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelectorAll("[data-animate]")!,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }
    );
  }, []);

  return (
    <section ref={heroRef} className="border-b border-border/60 py-16">
      <Container>
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <h1 data-animate className="text-3xl sm:text-4xl font-semibold tracking-tight">Experience Our Solutions in Action</h1>
          <p data-animate className="text-foreground/80 max-w-[70ch] mx-auto">Explore the features, workflows, and insights just like a real user. This independent demo runs on simulated data in a safe sandbox.</p>
          <div data-animate className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 pt-2">
            <Button size="lg">Start Interactive Demo</Button>
            <Button size="lg" variant="outline" className="gap-2"><PlayCircle className="h-4 w-4" /> Watch Guided Tour</Button>
          </div>
          <div data-animate className="pt-4 text-xs text-foreground/70">Used by 100+ institutions • Trusted by teams in wealth, compliance, banking & insurance</div>
        </div>
      </Container>
    </section>
  );
}

function EnvironmentPreview() {
  const [sidebarW, setSidebarW] = useState(280); // px
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startW = useRef(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [activeArea, setActiveArea] = useState<"Wealth" | "Compliance" | "Banking" | "Insurance" | "SME">("Compliance");

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - startX.current;
      const newW = Math.min(420, Math.max(220, startW.current + dx));
      setSidebarW(newW);
    };
    const onUp = () => (isDragging.current = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    if (!wrapRef.current) return;
    gsap.fromTo(
      wrapRef.current.querySelectorAll("[data-fade]")!,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }
    );
  }, []);

  return (
    <section className="py-10">
      <Container>
        <div className="mb-2 text-xs font-medium text-[var(--accent-green)]">
          Demo Mode — {activeArea === 'Banking' ? 'All figures are simulated for demonstration purposes' : 'Data is simulated for demonstration purposes'}
        </div>
        <div ref={wrapRef} className="relative rounded-lg border border-border/60 overflow-hidden bg-background/40">
          <div className="flex min-h-[520px]">
            {/* Sidebar */}
            <aside
              data-fade
              className="shrink-0 border-r border-border/60 bg-background/60"
              style={{ width: sidebarW }}
            >
              <div className="h-12 border-b border-border/60 flex items-center px-4 font-semibold">Navigation</div>
              <nav className="p-2 text-sm">
                <SideLink icon={LineChart} label="Wealth" active={activeArea === 'Wealth'} onClick={() => setActiveArea('Wealth')} />
                <SideLink icon={Shield} label="Compliance" active={activeArea === 'Compliance'} onClick={() => setActiveArea('Compliance')} />
                <SideLink icon={Landmark} label="Banking" active={activeArea === 'Banking'} onClick={() => setActiveArea('Banking')} />
                <SideLink icon={Umbrella} label="Insurance" active={activeArea === 'Insurance'} onClick={() => setActiveArea('Insurance')} />
                <SideLink icon={Building2} label="SME Finance" active={activeArea === 'SME'} onClick={() => setActiveArea('SME')} />
              </nav>
            </aside>

            {/* Separator */}
            <Separator onPointerDown={(e) => {
              isDragging.current = true;
              startX.current = e.clientX;
              startW.current = sidebarW;
            }} />

            {/* Main content */}
            <section className="flex-1 min-w-0">
              {activeArea === 'Compliance' ? (
                <ComplianceEnvironment />
              ) : activeArea === 'Banking' ? (
                <BankingEnvironment />
              ) : (
                <>
                  <TopKPIBar />
                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    <ModuleCard title="Portfolio Snapshot" desc="YTD +8.2% | Volatility 6.1%" />
                    <ModuleCard title="AI Trade Advisory" desc="Run a simulation to see suggested trades" cta="Run Simulation" />
                    <ModuleCard title="Compliance Monitor" desc="3 Insider Trading alerts | 1 New case" />
                    <ModuleCard title="Settlement Speed" desc="Avg 1.2s (p95 2.1s)" />
                    <ModuleCard title="Risk Score" desc="Improved +15% via data enrichment" />
                    <ModuleCard title="Reporting" desc="Export a sample report to PDF" cta="Export Report" />
                  </div>
                </>
              )}
            </section>
          </div>

          {/* Onboarding overlay */}
          <OnboardingOverlay />
        </div>
      </Container>
    </section>
  );
}

function SideLink({ icon: Icon, label, active = false, onClick }: { icon: any; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      className={`w-full text-left rounded-md px-3 py-2 flex items-center gap-2 hover:bg-foreground/5 ${active ? "bg-foreground/5" : ""}`}
      type="button"
      onClick={onClick}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}

function Separator({ onPointerDown }: { onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(ref.current, { boxShadow: "0 0 0 0 rgba(0,0,0,0)", duration: 1 });
  }, []);
  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      className="w-1.5 cursor-col-resize bg-foreground/10 hover:bg-foreground/20 transition-colors"
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize sidebar"
    />
  );
}

function TopKPIBar() {
  return (
    <div className="border-b border-border/60 bg-background/60 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
      <KPI label="Portfolio Growth YTD" value="+8.2%" />
      <KPI label="Alerts Resolved" value="92%" />
      <KPI label="Settlement Speed" value="1.2s avg" />
      <KPI label="Risk Score Improvements" value="+15%" />
    </div>
  );
}

function KPI({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border/60 bg-background/40 px-3 py-2">
      <div className="text-foreground/70">{label}</div>
      <div className="text-foreground font-semibold">{value}</div>
    </div>
  );
}

function ModuleCard({ title, desc, cta }: { title: string; desc: string; cta?: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-4 hover:-translate-y-0.5 hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-foreground/80">{desc}</div>
        </div>
        <span className="text-foreground/60" aria-label="Help: Explains the business value of this feature">
          <HelpCircle className="h-4 w-4" />
        </span>
      </div>
      {cta ? (
        <div className="pt-3">
          <Button size="sm" variant="outline" className="gap-2">{cta} <ChevronRight className="h-4 w-4" /></Button>
        </div>
      ) : null}
    </div>
  );
}

function OnboardingOverlay() {
  const [step, setStep] = useState<number | null>(1);
  const next = () => setStep((s) => (s && s < 4 ? s + 1 : null));
  const prev = () => setStep((s) => (s && s > 1 ? s - 1 : s));
  const skip = () => setStep(null);

  if (step == null) return null;

  const tips: Record<number, { title: string; body: string }> = {
    1: { title: "Here’s your Wealth Overview", body: "Start with portfolio analytics and KPIs." },
    2: { title: "Try an AI Trade Advisory simulation", body: "Generate mock trade ideas instantly." },
    3: { title: "Switch to Compliance Module", body: "View insider trading alerts and reports." },
    4: { title: "Export a sample report", body: "Download a PDF with simulated data." },
  };

  return (
    <div className="absolute inset-0 bg-black/40 grid place-items-center z-10">
      <div className="w-[92vw] max-w-xl rounded-lg border border-border bg-background/95 backdrop-blur p-5 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-semibold">{tips[step].title}</div>
            <div className="text-sm text-foreground/80 mt-1">{tips[step].body}</div>
          </div>
          <Button size="sm" variant="outline" onClick={skip}><X className="h-4 w-4" /></Button>
        </div>
        <div className="flex items-center justify-between pt-4">
          <Button size="sm" variant="outline" onClick={prev} disabled={step === 1} className="gap-1"><ChevronLeft className="h-4 w-4" /> Back</Button>
          <div className="text-xs text-foreground/60">Step {step} of 4</div>
          <Button size="sm" onClick={next} className="gap-1">Next <ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}

function FeatureCallouts() {
  return (
    <section className="py-10 border-t border-border/60">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Callout title="Save 20+ hours/month" body="Automate routine tasks and reviews with AI-driven workflows." />
          <Callout title="Reduce breaches by up to 80%" body="Continuous monitoring and anomaly detection help prevent incidents." />
          <Callout title="Access 50+ asset classes" body="Trade and analyze a broad universe in one place." />
        </div>
      </Container>
    </section>
  );
}

function Callout({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-4">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-foreground/80">{body}</div>
    </div>
  );
}

function ActionFooter() {
  return (
    <section className="py-12 border-t border-border/60">
      <Container>
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="text-lg font-semibold">Ready to go deeper?</div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg">Request a Full Access Trial</Button>
            <Button size="lg" variant="outline">Book a Live Expert Walkthrough</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
