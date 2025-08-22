"use client";

import { Container } from "@/components/container";
import Link from "next/link";
import { FileText, BookOpen, Video, Code2, ArrowRight, Search, ShieldCheck, Landmark, Building2, Umbrella, Smartphone } from "lucide-react";
import { useState } from "react";

const resources = [
  {
    id: "blog",
    title: "Blog: RegTech Trends",
    Icon: FileText,
    blurb: "Articles on compliance automation, AI risk scoring, model governance, and market surveillance.",
    href: "/blog",
  },
  {
    id: "whitepapers",
    title: "Whitepapers: AI in Compliance",
    Icon: BookOpen,
    blurb: "Deep dives into model explainability, validation, and regulatory alignment.",
    href: "/whitepapers",
  },
  {
    id: "webinars",
    title: "Webinars & Tutorials",
    Icon: Video,
    blurb: "Expert walkthroughs, product demos, and compliance best practices.",
    href: "/webinars",
  },
  {
    id: "docs",
    title: "API Documentation",
    Icon: Code2,
    blurb: "Developer docs, SDKs, and quickstarts to integrate RegTech into your stack.",
    href: "/docs",
  },
] as const;

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<"guides" | "docs" | "videos" | "pricing" | "certs">("guides");
  const [query, setQuery] = useState("");
  return (
    <main>
      {/* Header & Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">In‑Depth Resources for Brokers, Firms, and Compliance Teams</h1>
            <p className="mt-3 text-foreground/80">Guides, playbooks, technical docs, and expert insights to help you master AI‑driven compliance, banking, and wealth solutions.</p>
            <div className="mt-6 mx-auto max-w-2xl">
              <div className="relative">
                <input value={query} onChange={(e)=> setQuery(e.target.value)} placeholder="Search by topic, module, or regulation" className="w-full rounded-md border border-border bg-background/60 px-10 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--accent-green)]/40 text-white placeholder:text-[#CCCCCC]" />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#content" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm hover:bg-foreground/5">Browse All Resources</Link>
              <Link href="/schedule-demo" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm hover:bg-foreground/5">Talk to an Expert</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Tabs */}
      <section id="content" className="py-16">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            {[
              { key: "guides", label: "Guides & Playbooks" },
              { key: "docs", label: "API & Technical Docs" },
              { key: "videos", label: "Videos & Webinars" },
              { key: "pricing", label: "Pricing & Plan Comparisons" },
              { key: "certs", label: "Compliance Certifications" },
            ].map((t) => (
              <button key={t.key} onClick={()=> setActiveTab(t.key as any)} className={`rounded-full border px-3 py-1 ${activeTab === t.key ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)] border-[var(--accent-green)]/40' : 'border-border hover:bg-foreground/5'}`}>{t.label}</button>
            ))}
          </div>

          {/* Main content */}
          <div className="mt-8 space-y-12">
            {/* Guides & Playbooks */}
            {activeTab === 'guides' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[ 
                  { title: 'Compliance Suite Guide (India)', desc: 'SEBI‑aligned AI Risk Scoring, Surveillance, Checklists, Reporting, Mobile.', href: '/guides/compliance-suite-india', Icon: ShieldCheck },
                  { title: 'Banking: Fraud Detection Playbook', desc: 'Entity graphs, anomaly scoring, INR blocking benchmarks.', href: '/guides/fraud-detection-playbook', Icon: Landmark },
                  { title: 'Wealth: Expense Optimization Handbook', desc: 'Variance alerts, vendor benchmarks, chargeback best practices.', href: '/guides/expense-optimization', Icon: Building2 },
                  { title: 'Insurance & SME: Parametric & Credit Scoring', desc: 'On‑demand triggers, alternative credit models with Indian datasets.', href: '/guides/insurance-sme', Icon: Umbrella },
                ].filter(r => r.title.toLowerCase().includes(query.toLowerCase())).map(({ title, desc, href, Icon }) => (
                  <Link key={title} href={href} className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]"><Icon className="h-5 w-5" /></span>
                      <div className="min-w-0">
                        <div className="font-semibold leading-tight">{title}</div>
                        <p className="mt-1 text-sm text-foreground/80 line-clamp-3">{desc}</p>
                        <span className="mt-3 inline-flex items-center gap-2 text-[var(--accent-green)] text-sm">Read Now <ArrowRight className="h-4 w-4" /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* API & Technical Docs */}
            {activeTab === 'docs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[ 
                  { title: 'API Documentation Hub', desc: 'Developer docs, SDKs, quickstarts.', href: '/docs', Icon: Code2 },
                  { title: 'Mobile Compliance Toolkit', desc: 'Attestations, approvals, scan‑to‑PDF, offline sync.', href: '/toolkits/mobile-compliance', Icon: Smartphone },
                  { title: 'Integration Guides', desc: 'Custom APIs for broker, bank, insurance platforms.', href: '/docs/integrations', Icon: Code2 },
                ].filter(r => r.title.toLowerCase().includes(query.toLowerCase())).map(({ title, desc, href, Icon }) => (
                  <Link key={title} href={href} className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]"><Icon className="h-5 w-5" /></span>
                      <div className="min-w-0">
                        <div className="font-semibold leading-tight">{title}</div>
                        <p className="mt-1 text-sm text-foreground/80 line-clamp-3">{desc}</p>
                        <span className="mt-3 inline-flex items-center gap-2 text-[var(--accent-green)] text-sm">Open Docs <ArrowRight className="h-4 w-4" /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Videos & Webinars */}
            {activeTab === 'videos' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[ 'Guided Tour: AI‑Based Membership Risk Scoring (5 min)', 'Real‑Time Trade Surveillance Deep Dive (8 min)', 'Automated Compliance Checklist Demo (4 min)', 'Regulatory Reporting in One Click (6 min)', 'Fraud Detection: Case Walkthrough (9 min)' ]
                  .filter(t => t.toLowerCase().includes(query.toLowerCase()))
                  .map((title) => (
                  <Link key={title} href="#" className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]"><Video className="h-5 w-5" /></span>
                      <div className="min-w-0">
                        <div className="font-semibold leading-tight">{title}</div>
                        <span className="mt-3 inline-flex items-center gap-2 text-[var(--accent-green)] text-sm">Watch <ArrowRight className="h-4 w-4" /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pricing & Plans */}
            {activeTab === 'pricing' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/pricing#single-use-case" className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="font-semibold">Single Use Case — per module</div>
                    <div className="text-sm text-foreground/80">Any ONE module (Risk Scoring, Surveillance, Reporting, Mobile Tools, etc.)</div>
                  </Link>
                  <Link href="/pricing#multi-use-case" className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="font-semibold">Multi Use Case (Most Popular) — suite access</div>
                    <div className="text-sm text-foreground/80">All modules across Wealth, Banking, Compliance, Insurance, SME Finance</div>
                  </Link>
                </div>
                <Link href="/pricing" className="inline-flex items-center gap-2 text-[var(--accent-green)] text-sm">View Feature Comparison <ArrowRight className="h-4 w-4" /></Link>
              </div>
            )}

            {/* Compliance Certifications */}
            {activeTab === 'certs' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[ {label:'ISO 27001',desc:'Information security certified'}, {label:'SOC 2 (In Progress)',desc:'Audit underway'}, {label:'GDPR‑Ready',desc:'EU data privacy compliance'}, {label:'SEBI Guidance Aligned',desc:'Indian market alignment'} ].map(({label,desc}) => (
                    <div key={label} className="rounded-lg border border-border bg-background/40 p-4 text-center">
                      <div className="font-semibold">{label}</div>
                      <div className="text-xs text-foreground/70 mt-1">{desc}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-border bg-background/30 p-5 text-sm text-center text-[var(--accent-green)]/80">Compliance badges: ISO 27001 • SOC 2 (in progress) • GDPR‑ready • SEBI guidance aligned</div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Solutions by Need & Library */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold">Solutions by Need</h2>
                <button className="text-xs rounded-full border px-3 py-1 border-[var(--accent-green)]/40 text-[var(--accent-green)] hover:bg-[var(--accent-green)]/10">Most Requested</button>
              </div>
              <div className="space-y-2 text-sm">
                {[ 
                  { label: 'Grow my investment portfolio', href: '/guides/expense-optimization' },
                  { label: 'Ensure compliance in brokerage operations', href: '/guides/compliance-suite-india' },
                  { label: 'Automate my SME’s finances', href: '/guides/insurance-sme' },
                  { label: 'Launch a neobank', href: '/guides/fraud-detection-playbook' },
                  { label: 'Protect against climate event losses', href: '/guides/insurance-sme' },
                ].map((i) => (
                  <Link key={i.label} href={i.href} className="group rounded-lg border border-border bg-background/40 p-3 hover:-translate-y-0.5 hover:shadow-md transition-all flex items-center justify-between">
                    <span>{i.label}</span>
                    <ArrowRight className="h-4 w-4 text-foreground/60 group-hover:text-[var(--accent-green)]" />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-3">Resources & Insights Library</h2>
              <div className="overflow-auto rounded border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-background/40">
                      <th className="px-3 py-2 text-left">Title</th>
                      <th className="px-3 py-2 text-left">Type</th>
                      <th className="px-3 py-2 text-left">Category</th>
                      <th className="px-3 py-2 text-left">Updated</th>
                      <th className="px-3 py-2 text-left">Access</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[ 
                      { title: 'Compliance Suite Guide (India)', type: 'Guide', cat: 'Compliance', updated: 'Aug 2025', href: '/guides/compliance-suite-india' },
                      { title: 'Fraud Detection Playbook', type: 'Guide', cat: 'Banking', updated: 'Jun 2025', href: '/guides/fraud-detection-playbook' },
                      { title: 'Expense Optimization Handbook', type: 'Guide', cat: 'Wealth', updated: 'May 2025', href: '/guides/expense-optimization' },
                      { title: 'Insurance & SME: Parametric & Credit Scoring', type: 'Guide', cat: 'Insurance', updated: 'May 2025', href: '/guides/insurance-sme' },
                      { title: 'API Documentation', type: 'Docs', cat: 'Developers', updated: 'Ongoing', href: '/docs' },
                      { title: 'Mobile Compliance Toolkit', type: 'Toolkit', cat: 'Developers', updated: 'Ongoing', href: '/toolkits/mobile-compliance' },
                       { title: 'Integration Guides', type: 'Docs', cat: 'Developers', updated: 'Ongoing', href: '/docs/integrations' },
                    ].filter(r => r.title.toLowerCase().includes(query.toLowerCase())).map((r) => (
                      <tr key={r.title} className="border-b border-border/50">
                        <td className="px-3 py-2">{r.title}</td>
                        <td className="px-3 py-2">{r.type}</td>
                        <td className="px-3 py-2">{r.cat}</td>
                        <td className="px-3 py-2">{r.updated}</td>
                        <td className="px-3 py-2"><Link href={r.href} className="inline-flex items-center rounded-md border border-[var(--accent-green)]/40 px-3 py-1 text-xs text-[var(--accent-green)] hover:bg-[var(--accent-green)]/10">Open</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
