"use client";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Sparkles, ActivitySquare, ClipboardCheck, Smartphone, FileDown, ShieldAlert, PiggyBank, ArrowRight, Umbrella, Building2 } from "lucide-react";
import Link from "next/link";

type FeatureCategory = "Wealth" | "Banking" | "Compliance" | "Insurance" | "SME Finance";

const featureSections: Array<{
  id: string;
  title: string;
  Icon: any;
  blurb: string;
  bullets: string[];
  category: FeatureCategory;
}> = [
  {
    id: "risk",
    title: "AI‑Based Membership Risk Scoring",
    Icon: Sparkles,
    blurb:
      "Make fast, accurate onboarding decisions with explainable AI. Blend internal and external signals to produce transparent, auditable risk scores.",
    bullets: [
      "Explainable features and reason codes",
      "Bring‑your‑own data sources and weights",
      "Model monitoring and drift alerts",
    ],
    category: "Compliance",
  },
  {
    id: "surveillance",
    title: "Real‑Time Trade Surveillance",
    Icon: ActivitySquare,
    blurb:
      "Detect market manipulation instantly with streaming analytics. Continuously evaluate orders, fills, and positions against pattern libraries.",
    bullets: [
      "Streaming detection for spoofing/layering",
      "Entity and strategy level views",
      "Noise‑aware alert routing and SLAs",
    ],
    category: "Compliance",
  },
  {
    id: "checklist",
    title: "Automated Compliance Checklist",
    Icon: ClipboardCheck,
    blurb:
      "Dynamic, data‑driven checklists that adapt as regulations change. Eliminate manual follow‑ups with automated evidence capture.",
    bullets: [
      "Rule library and version control",
      "Conditional steps and assignments",
      "Evidence capture with audit trail",
    ],
    category: "Compliance",
  },
  {
    id: "mobile",
    title: "Mobile‑First Compliance Tools",
    Icon: Smartphone,
    blurb:
      "Capture attestations, approvals, and documents from anywhere. Offline‑first apps sync when connectivity is restored.",
    bullets: [
      "iOS/Android with SSO",
      "Push tasks and attestations",
      "Mobile document scanner",
    ],
    category: "Compliance",
  },
  {
    id: "reporting",
    title: "One‑Click Regulatory Reporting",
    Icon: FileDown,
    blurb:
      "Generate regulator‑ready packages with a single click. Built‑in validation, templates, and digital signatures.",
    bullets: [
      "Pre‑built templates for major regimes",
      "Automated validations and sign‑off",
      "Exports: PDF, CSV, and API",
    ],
    category: "Compliance",
  },
  {
    id: "fraud",
    title: "Fraud Detection",
    Icon: ShieldAlert,
    blurb:
      "Graph and anomaly models expose synthetic identities and collusive behavior across accounts, devices, and channels.",
    bullets: [
      "Entity resolution and device graph",
      "Anomaly detection with feedback loop",
      "Case management and investigations",
    ],
    category: "Banking",
  },
  {
    id: "expense",
    title: "Expense Optimization",
    Icon: PiggyBank,
    blurb:
      "Identify waste and optimize spend across desks and vendors with automated reconciliation and benchmarks.",
    bullets: [
      "Spend classification and variance alerts",
      "Contract benchmarks and renegotiation",
      "Automated allocation and chargeback",
    ],
    category: "Wealth",
  },
  {
    id: "insurance-parametric",
    title: "On-Demand and Parametric Coverage Automation",
    Icon: Umbrella,
    blurb:
      "Digitize underwriting, claims, and payouts with AI-powered risk models and real-time event data feeds. Our insurance module is designed for on-demand, gig-economy, and parametric products, enabling faster quotes, instant payouts, and scalable compliance.",
    bullets: [
      "Dynamic policy creation and pricing based on live risk signals",
      "Parametric triggers for climate, commodity, and event-based payouts",
      "Instant claims processing with automated verification and fraud detection",
      "Integration APIs for broker, marketplace, or carrier platforms",
    ],
    category: "Insurance",
  },
  {
    id: "sme-finance-suite",
    title: "AI-Driven Lending, Credit, and Cash Flow Tools",
    Icon: Building2,
    blurb:
      "Empower small and medium businesses with fast funding decisions, alternative credit scoring, and proactive cash flow management. Our SME Finance module streamlines underwriting, optimizes liquidity, and integrates with accounting systems for real-time insights.",
    bullets: [
      "Alternative credit scoring models using transaction, social, and supply-chain data",
      "Automated invoice factoring and supply chain financing workflows",
      "Revenue-based financing models tailored to subscription and SaaS businesses",
      "Cash flow optimization dashboards with variance alerts and liquidity forecasts",
    ],
    category: "SME Finance",
  },
] as const;

export default function FeaturesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Platform Features</h1>
            <p className="mt-3 text-foreground/80">
              Explore our AI‑powered modules in depth. Each feature integrates with your workflows and scales as you grow.
            </p>
          </div>
          {/* Dashboard quick nav pills */}
          <nav className="mt-8 flex flex-wrap gap-2 text-sm text-foreground/80" aria-label="Features quick navigation">
            {featureSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border px-3 py-1 hover:bg-foreground/5">
                {s.title}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Category sections */}
      {(["Wealth","Banking","Compliance","Insurance","SME Finance"] as FeatureCategory[]).map((cat) => {
        const items = featureSections.filter((f) => f.category === cat);
        return (
          <section id={cat.toLowerCase().replace(/\s/g, '-')} key={cat} className="py-12 border-b border-border/60">
            <Container>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold tracking-tight">{cat}</h2>
                {items.length === 0 ? (
                  <p className="mt-2 text-sm text-foreground/70">More features for {cat} coming soon.</p>
                ) : null}
              </div>
              {items.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {items.map(({ id, title, Icon, blurb, bullets }) => (
                    <div id={id} key={id} className="rounded-xl border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-semibold leading-tight">{title}</h3>
                          <p className="mt-1 text-sm text-foreground/80">{blurb}</p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                        {bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" aria-hidden />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex gap-2">
                        {id === "expense" ? (
                          <>
                            <Link href="/features/expense-optimization"><Button size="sm">Get Started</Button></Link>
                            <Link href="/pricing"><Button size="sm" variant="outline" className="gap-2">View docs <ArrowRight className="h-4 w-4" /></Button></Link>
                          </>
                        ) : id === "fraud" ? (
                          <>
                            <Link href="/features/fraud-detection"><Button size="sm">Get Started</Button></Link>
                            <Link href="/pricing"><Button size="sm" variant="outline" className="gap-2">View docs <ArrowRight className="h-4 w-4" /></Button></Link>
                          </>
                        ) : (cat === "Compliance") ? (
                          <>
                            <Link href="/features/compliance"><Button size="sm">Get Started</Button></Link>
                            <Link href="/pricing"><Button size="sm" variant="outline" className="gap-2">View docs <ArrowRight className="h-4 w-4" /></Button></Link>
                          </>
                        ) : (
                          <>
                            <Button size="sm">Get Started</Button>
                            <Button size="sm" variant="outline" className="gap-2">View docs <ArrowRight className="h-4 w-4" /></Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Container>
          </section>
        );
      })}

      {/* CTA: Package purchase */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Unlock every feature in one package</h2>
            <p className="mt-2 text-foreground/80">Choose a plan to enable the full suite across Wealth, Banking, Compliance, Insurance, and SME Finance.</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="/pricing#single-use-case"><Button size="lg">Choose Single Use Case</Button></Link>
              <Link href="/pricing#multi-use-case"><Button size="lg" variant="outline">Choose Multi Use Case</Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
