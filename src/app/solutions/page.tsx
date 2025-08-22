"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { FeaturesCarousel } from "@/components/features-carousel";
import {
  Shield,
  Briefcase,
  LineChart,
  Wallet,
  HeartPulse,
  Building2,
  ArrowRight,
  Search,
  TrendingUp,
  ShieldCheck,
  Cog,
  Landmark,
  Umbrella,
} from "lucide-react";

const sections = [
  {
    id: "investment",
    title: "Investment & Asset Growth",
    Icon: LineChart,
    blurb:
      "Optimize portfolio performance with analytics, KPI dashboards, and insights that drive sustainable asset growth.",
    bullets: [
      "Portfolio KPI dashboards",
      "Alpha and risk attribution",
      "Client profitability & churn analytics",
    ],
  },
  {
    id: "compliance",
    title: "Financial Compliance (RegTech)",
    Icon: Shield,
    blurb:
      "Automate compliance with AI risk scoring, rule-library updates, and one‑click regulatory reporting.",
    bullets: [
      "AI‑based risk scoring",
      "Checklist & rule automation",
      "One‑click regulatory reporting",
    ],
  },
  {
    id: "wealth",
    title: "Wealth Management",
    Icon: Briefcase,
    blurb:
      "Scale advisory operations with suitability checks, model portfolios, and client lifecycle automation.",
    bullets: [
      "Suitability & eligibility checks",
      "Model portfolios & drift alerts",
      "Client onboarding workflows",
    ],
  },
  {
    id: "banking",
    title: "Digital Banking & Payments",
    Icon: Wallet,
    blurb:
      "Detect fraud in real‑time, streamline KYC/KYB, and monitor transactions across channels and rails.",
    bullets: [
      "Real‑time transaction surveillance",
      "KYC/KYB orchestration",
      "Graph analytics for fraud rings",
    ],
  },
  {
    id: "insurance",
    title: "Insurance & Risk Management",
    Icon: HeartPulse,
    blurb:
      "Underwriting support, claims fraud analytics, and risk dashboards to improve combined ratios.",
    bullets: [
      "Claims fraud detection",
      "Underwriting risk scoring",
      "Exposure & catastrophe views",
    ],
  },
  {
    id: "sme",
    title: "SME & Business Finance",
    Icon: Building2,
    blurb:
      "Affordable RegTech for SMEs: cloud SaaS, pay‑as‑you‑go options, and mobile tools for teams on the move.",
    bullets: [
      "Cloud SaaS & shared infra",
      "Usage‑based pricing",
      "Mobile attestations & approvals",
    ],
  },
] as const;

export default function SolutionsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const gradientRef = useRef<HTMLDivElement | null>(null);

  const topCategories = [
    { id: "wealth", title: "Wealth", Icon: TrendingUp, href: "#wealth", desc: "Portfolio growth, analytics, and advisory." },
    { id: "compliance", title: "Financial Compliance & RegTech", Icon: ShieldCheck, href: "#compliance", desc: "AI risk scoring, reporting, and workflows." },
    { id: "wealth-advisory", title: "Wealth Management & Advisory", Icon: Briefcase, href: "#wealth", desc: "Suitability, model portfolios, client lifecycle." },
    { id: "banking", title: "Digital Banking & Payments", Icon: Landmark, href: "#banking", desc: "Fraud analytics and real‑time surveillance." },
    { id: "insurance", title: "Insurance & Risk Management", Icon: Umbrella, href: "#insurance", desc: "Claims fraud, underwriting, and risk dashboards." },
    { id: "sme", title: "SME & Business Finance", Icon: Building2, href: "#sme", desc: "Cloud SaaS, usage pricing, and mobile tools." },
  ] as const;

  const [openCategory, setOpenCategory] = useState<string | null>(null);

  useEffect(() => {
    const el = gradientRef.current;
    if (!el) return;

    const base = { g1x: 80, g1y: 20, g2x: 20, g2y: 80 };
    const current = { ...base };
    const target = { ...base };
    const ease = 0.08;
    const offset = 12;
    let rafId = 0;

    const setVars = () => {
      el.style.setProperty("--sx1", `${current.g1x}%`);
      el.style.setProperty("--sy1", `${current.g1y}%`);
      el.style.setProperty("--sx2", `${current.g2x}%`);
      el.style.setProperty("--sy2", `${current.g2y}%`);
    };

    const animate = () => {
      current.g1x += (target.g1x - current.g1x) * ease;
      current.g1y += (target.g1y - current.g1y) * ease;
      current.g2x += (target.g2x - current.g2x) * ease;
      current.g2y += (target.g2y - current.g2y) * ease;
      setVars();
      rafId = requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      const dx = (nx - 0.5) * 2;
      const dy = (ny - 0.5) * 2;
      target.g1x = Math.max(0, Math.min(100, base.g1x + dx * offset));
      target.g1y = Math.max(0, Math.min(100, base.g1y + dy * offset));
      target.g2x = Math.max(0, Math.min(100, base.g2x - dx * offset));
      target.g2y = Math.max(0, Math.min(100, base.g2y - dy * offset));
    };

    setVars();
    rafId = requestAnimationFrame(animate);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <main className="relative">
      {/* Moving vector gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          ref={gradientRef}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(60% 60% at var(--sx1,80%) var(--sy1,20%), color-mix(in oklch, #57564F 28%, transparent), transparent 60%), radial-gradient(70% 70% at var(--sx2,20%) var(--sy2,80%), color-mix(in oklch, #57564F 18%, transparent), transparent 60%)",
          }}
        />
      </div>
      {/* Hero */}
      <section className="border-b border-border/60 py-16 text-center">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
              Comprehensive
              {" "}
              <span className="relative font-serif italic text-[#CCCCCC]"><span className="saber-text inline-block align-baseline">Wealth</span></span>,
              {" "}
              <span className="relative font-serif italic text-[#CCCCCC]">
                <span className="saber-text inline-block align-baseline">Compliance</span>
              </span>,
              {" "}
              <span className="relative font-serif italic text-[#CCCCCC]">
                <span className="saber-text inline-block align-baseline">Banking</span>
              </span>, and
              {" "}
              <span className="relative font-serif italic text-[#CCCCCC]">
                <span className="saber-text inline-block align-baseline">Risk</span>
              </span>
              {" "}
              Solutions
            </h1>
            <p className="mt-4 text-[#CCCCCC]">
              Explore our solutions designed to help individuals, businesses, and institutions thrive in the
              evolving financial landscape.
            </p>
          </div>

          {/* Search */}
          <div className="mt-6 mx-auto max-w-2xl">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solutions (e.g., Robo‑Advisory)"
                className="w-full rounded-md border border-border bg-background/60 px-10 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--accent-green)]/40 text-white placeholder:text-[#CCCCCC]"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
            </div>
          </div>

          {/* Quick filters */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
            {[
              { key: "wealth", label: "Wealth" },
              { key: "banking", label: "Banking" },
              { key: "compliance", label: "Compliance" },
              { key: "insurance", label: "Insurance" },
              { key: "sme", label: "SME Finance" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter((prev) => (prev === f.key ? null : f.key))}
                className={`rounded-full border px-3 py-1 transition-colors ${
                  filter === f.key ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border-[var(--accent-green)]/40" : "border-border hover:bg-foreground/5"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Top-level category grid with expandable panels */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topCategories
              .filter((c) => (filter ? c.id.startsWith(filter) : true))
              .map(({ id, title, Icon, desc, href }) => (
                <div key={id} className="group rounded-lg border border-border bg-background/40 p-5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-tight">{title}</h3>
                      <p className="mt-1 text-sm text-foreground/80">{desc}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <Link href={href} className="text-[var(--accent-green)] text-sm hover:underline">
                      Explore Solutions
                    </Link>
                    <Button size="sm" variant="outline" onClick={() => setOpenCategory((v) => (v === id ? null : id))}>
                      {openCategory === id ? "Hide" : "Expand"}
                    </Button>
                  </div>
                  {openCategory === id && (
                    <div className="mt-4 rounded-md border border-border/60 p-4 text-sm text-foreground/80">
                      {id === "wealth" ? (
                        <div className="space-y-3">
                          <div>
                            <div className="font-medium">Investment & Asset Growth</div>
                            <ul className="mt-1 list-disc pl-5">
                              <li>Stock Trading Platforms — AI Trade Advisory Tools, Social Trading, Fractional Shares</li>
                              <li>Dividend Growth Investing — REIT Portfolios, DRIPs, Tax Strategies</li>
                            </ul>
                          </div>
                          <div>
                            <div className="font-medium">Alternative Investments</div>
                            <ul className="mt-1 list-disc pl-5">
                              <li>Real Estate Crowdfunding — Fractional Ownership, Commercial Syndication, Vacation Rentals</li>
                              <li>Private Equity & VC — Micro‑VC Funds, Startup Crowdfunding, Angel Syndicates</li>
                            </ul>
                          </div>
                          <div>
                            <div className="font-medium">Commodities & Precious Metals</div>
                            <ul className="mt-1 list-disc pl-5">
                              <li>Digital Gold — Tokenized Gold, Savings Accounts, Gold Stablecoins</li>
                            </ul>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="font-medium">Subcategories</div>
                          <p className="mt-1">Detailed subcategory breakdowns for {title} coming soon.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </Container>
      </section>

      {/* Sections */}
      {sections.map(({ id, title, Icon, blurb, bullets }) => (
        <section id={id} key={id} className="py-16 border-b border-border/60">
          <Container>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
              <div className="shrink-0">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                  <Icon className="h-6 w-6" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-3 text-foreground/80 max-w-[80ch]">{blurb}</p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-foreground/80">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-3">
                  <Button size="md">Talk to Sales</Button>
                  <Button size="md" variant="outline" className="gap-2">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Featured Solutions Carousel */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Featured Solutions</h2>
            <p className="mt-2 text-foreground/80">Trending tools and modules across wealth, compliance, and risk.</p>
          </div>
          <FeaturesCarousel />
        </Container>
      </section>

      {/* Use Case Pathways */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Solutions by Need</h2>
            <p className="mt-2 text-foreground/80">Jump straight to what you’re trying to achieve.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Grow my investment portfolio", href: "#wealth" },
              { label: "Ensure compliance in brokerage operations", href: "#compliance" },
              { label: "Automate my SME’s finances", href: "#sme" },
              { label: "Launch a neobank", href: "#banking" },
              { label: "Protect against climate event losses", href: "#insurance" },
            ].map((i) => (
              <Link key={i.label} href={i.href} className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{i.label}</span>
                  <ArrowRight className="h-4 w-4 text-foreground/60 group-hover:text-[var(--accent-green)]" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Resources & Insights */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Resources & Insights</h2>
            <p className="mt-2 text-foreground/80">Whitepapers, webinars, and case studies relevant to these solutions.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "AI in Compliance: An Executive Guide", href: "/whitepapers/ai-compliance" },
              { title: "Real‑Time Surveillance in 2025", href: "/webinars/surveillance-2025" },
              { title: "Case Study: 60% Compliance Cost Reduction", href: "/cases/cost-reduction" },
            ].map((r) => (
              <Link key={r.title} href={r.href} className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{r.title}</span>
                  <ArrowRight className="h-4 w-4 text-foreground/60 group-hover:text-[var(--accent-green)]" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Footer */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Not sure where to start? Talk to our experts.
            </h2>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Button size="lg">Contact Sales</Button>
              <Button size="lg" variant="outline">Book Demo</Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
