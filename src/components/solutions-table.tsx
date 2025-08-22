"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sparkles, ActivitySquare, ClipboardCheck, Smartphone, FileDown, ShieldAlert, PiggyBank, Umbrella, Building2 } from "lucide-react";

// Align landing solutions with Features and Pricing (Single vs Multi Use Case)
const solutionsData = [
  {
    category: "Compliance",
    solutions: [
      { Icon: Sparkles, title: "AI‑Based Membership Risk Scoring", desc: "Explainable AI to make fast, auditable onboarding decisions.", availability: "Single / Multi" },
      { Icon: ActivitySquare, title: "Real‑Time Trade Surveillance", desc: "Detect spoofing/layering with streaming analytics and pattern libraries.", availability: "Single / Multi" },
      { Icon: ClipboardCheck, title: "Automated Compliance Checklist", desc: "Dynamic checklists, assignments, and evidence capture.", availability: "Single / Multi" },
      { Icon: Smartphone, title: "Mobile‑First Compliance Tools", desc: "Capture attestations, approvals, and documents anywhere.", availability: "Single / Multi" },
      { Icon: FileDown, title: "One‑Click Regulatory Reporting", desc: "Templates, validations, and digital signatures for instant reports.", availability: "Single / Multi" },
    ]
  },
  {
    category: "Banking",
    solutions: [
      { Icon: ShieldAlert, title: "Fraud Detection", desc: "Graph and anomaly models uncover synthetic IDs and collusion.", availability: "Single / Multi" },
    ]
  },
  {
    category: "Wealth",
    solutions: [
      { Icon: PiggyBank, title: "Expense Optimization", desc: "Classify spend, flag variance, and automate allocation/chargeback.", availability: "Single / Multi" },
    ]
  },
  {
    category: "Insurance",
    solutions: [
      { Icon: Umbrella, title: "On‑Demand & Parametric Coverage Automation", desc: "Dynamic pricing, parametric triggers, and instant claims.", availability: "Single / Multi" },
    ]
  },
  {
    category: "SME Finance",
    solutions: [
      { Icon: Building2, title: "AI‑Driven Lending, Credit, and Cash Flow", desc: "Alternative scoring, invoice factoring, RBF, and liquidity.", availability: "Single / Multi" },
    ]
  },
];

export function SolutionsTable() {
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tableRef.current) return;

    const rows = tableRef.current.querySelectorAll('.solution-row');
    
    // Initial animation on mount
    gsap.fromTo(rows, 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      }
    );

    // Hover animations (scale only; no background overlay)
    rows.forEach((row) => {
      const handleMouseEnter = () => {
        gsap.to(row, {
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(row, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      row.addEventListener('mouseenter', handleMouseEnter);
      row.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        row.removeEventListener('mouseenter', handleMouseEnter);
        row.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);

  return (
    <div ref={tableRef} className="overflow-hidden rounded-lg border border-border/60 bg-transparent">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/90">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/90">Solution</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/90">Description</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/90">Plan</th>
            </tr>
          </thead>
          <tbody>
            {solutionsData.map((categoryData, categoryIndex) =>
              categoryData.solutions.map((solution, solutionIndex) => (
                <tr
                  key={`${categoryIndex}-${solutionIndex}`}
                  className="solution-row border-b border-border/50"
                >
                  <td className="px-6 py-4 text-sm font-medium text-foreground/80">
                    {solutionIndex === 0 ? (
                      <span className="inline-block">{categoryData.category}</span>
                    ) : (
                      <span className="text-transparent">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                        <solution.Icon className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-sm text-foreground">{solution.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground/80 max-w-md">
                    {solution.desc}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground/80">
                    <span className="inline-flex items-center gap-2">
                      <span className="rounded-full bg-[var(--accent-green)]/10 px-2 py-0.5 text-[var(--accent-green)] text-xs">Single</span>
                      <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-foreground/80 text-xs">Multi</span>
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
