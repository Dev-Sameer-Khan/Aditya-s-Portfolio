"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FileText, BookOpen, Video, Code2, ArrowUpRight, ShieldCheck, Landmark, Building2, Umbrella, Smartphone } from "lucide-react";

const resources = [
  {
    title: "Compliance Suite Guide (India)",
    desc: "AI Risk Scoring, Surveillance, Checklists, Reporting & Mobile — with SEBI‑aligned guidance.",
    href: "/guides/compliance-suite-india",
    Icon: ShieldCheck,
  },
  {
    title: "Banking: Fraud Detection Playbook",
    desc: "Entity graph, anomaly scoring, case workflows. INR benchmarks for transaction blocking.",
    href: "/guides/fraud-detection-playbook",
    Icon: Landmark,
  },
  {
    title: "Wealth: Expense Optimization Handbook",
    desc: "Variance alerts, vendor benchmarks, allocation & chargeback best practices.",
    href: "/guides/expense-optimization",
    Icon: Building2,
  },
  {
    title: "Insurance & SME: Parametric & Credit Scoring",
    desc: "On‑demand coverage triggers and alternative credit models with Indian datasets.",
    href: "/guides/insurance-sme",
    Icon: Umbrella,
  },
  {
    title: "API Documentation",
    desc: "Developer docs, SDKs, and quickstarts to integrate RegTech.",
    href: "/docs",
    Icon: Code2,
  },
  {
    title: "Mobile Compliance Toolkit",
    desc: "Attestations, approvals, scan‑to‑PDF — field teams stay audit‑ready.",
    href: "/toolkits/mobile-compliance",
    Icon: Smartphone,
  },
  {
    title: "Pricing & Plans (Single vs Multi)",
    desc: "Compare Single Use Case vs Multi Use Case with INR estimators.",
    href: "/pricing",
    Icon: FileText,
  },
  {
    title: "Videos & Webinars",
    desc: "Guided tours for compliance, fraud, and wealth modules.",
    href: "/webinars",
    Icon: Video,
  },
] as const;

export function ResourceCenter() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
      }
    );
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map(({ title, desc, href, Icon }, idx) => (
          <Link key={title} href={href} className="group">
            <div
              ref={(el) => {
                if (el) cardsRef.current[idx] = el;
              }}
              className="relative h-full rounded-lg border border-border bg-background/40 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-semibold leading-tight">{title}</div>
                  <p className="mt-1 text-sm text-foreground/80 line-clamp-3">{desc}</p>
                </div>
              </div>
              <span className="absolute right-4 top-4 text-foreground/40 group-hover:text-[var(--accent-green)] transition-colors">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-border bg-background/30 p-5 text-sm text-center text-[var(--accent-green)]/80">
        Compliance badges: ISO 27001 • SOC 2 (in progress) • GDPR‑ready • SEBI guidance aligned
      </div>
    </>
  );
}
