"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { Check, X, Zap, Building, Users } from "lucide-react";

const pricingData = [
  {
    name: "Single Use Case",
    icon: Zap,
    price: "Per‑module",
    subtitle: "Enable any one module",
    description: "Perfect when you want to start with a single capability like Risk Scoring, Surveillance, Reporting, or Mobile tools.",
    features: [
      { name: "Any ONE module of your choice", included: true },
      { name: "AI‑Based Membership Risk Scoring", included: false },
      { name: "Real‑Time Trade Surveillance", included: false },
      { name: "Automated Compliance Checklist", included: false },
      { name: "Mobile‑First Compliance Tools", included: false },
      { name: "One‑Click Regulatory Reporting", included: false },
      { name: "Fraud Detection", included: false },
      { name: "Expense Optimization", included: false },
      { name: "On‑Demand & Parametric Coverage Automation", included: false },
      { name: "AI‑Driven Lending, Credit, Cash Flow (SME)", included: false },
      { name: "API Access", included: false },
      { name: "Priority Support", included: false },
      { name: "Custom Integrations", included: false },
      { name: "Dedicated Account Manager", included: false },
    ],
    cta: "Choose Single Use Case",
    popular: false,
    billing: "Priced per enabled module"
  },
  {
    name: "Multi Use Case",
    icon: Users,
    price: "Suite",
    subtitle: "Unlock all modules",
    description: "Full platform access across Wealth, Banking, Compliance, Insurance, and SME Finance modules.",
    features: [
      { name: "Access to all modules", included: true },
      { name: "AI‑Based Membership Risk Scoring", included: true },
      { name: "Real‑Time Trade Surveillance", included: true },
      { name: "Automated Compliance Checklist", included: true },
      { name: "Mobile‑First Compliance Tools", included: true },
      { name: "One‑Click Regulatory Reporting", included: true },
      { name: "Fraud Detection", included: true },
      { name: "Expense Optimization", included: true },
      { name: "On‑Demand & Parametric Coverage Automation", included: true },
      { name: "AI‑Driven Lending, Credit, Cash Flow (SME)", included: true },
      { name: "API Access", included: true },
      { name: "Priority Support", included: true },
      { name: "Custom Integrations", included: true },
      { name: "Dedicated Account Manager", included: true },
    ],
    cta: "Choose Multi Use Case",
    popular: true,
    billing: "Best value package"
  }
];

export function PricingPlans() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    
    // Initial animation
    gsap.fromTo(cards, 
      { opacity: 0, y: 40, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out"
      }
    );

    // Hover animations
    cards.forEach((card, index) => {
      const handleMouseEnter = () => {
        gsap.to(card, {
          y: -8,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);

  return (
    <div ref={sectionRef}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 justify-items-center">
        {pricingData.map((plan, index) => (
          <div
            key={plan.name}
            ref={(el) => {
              if (el) cardsRef.current[index] = el;
            }}
            className={`relative w-full max-w-md rounded-xl border p-6 lg:p-8 ${
              plan.popular 
                ? 'border-[var(--accent-green)] bg-[var(--accent-green)]/5' 
                : 'border-border bg-background/40'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[var(--accent-green)] text-black px-3 py-1 text-xs font-medium rounded-full">
                  Most Popular
                </span>
              </div>
            )}

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                  <plan.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="text-sm text-foreground/70">{plan.subtitle}</p>
                </div>
              </div>

      <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && plan.price !== "Pay-as-you-go" && (
                    <span className="text-foreground/70">/month</span>
                  )}
                </div>
                <p className="text-xs text-foreground/60 mt-1">{plan.billing}</p>
              </div>

              <p className="text-sm text-foreground/80 leading-relaxed mb-6">
                {plan.description}
              </p>

              <Button 
                className={`w-full ${plan.popular ? 'bg-[var(--accent-green)] hover:brightness-110' : ''}`}
                variant={plan.popular ? "primary" : "outline"}
              >
                {plan.cta}
              </Button>
              {plan.name === "Multi Use Case" && (
                <div className="mt-2">
                  <Link href="/demo" className="inline-flex w-full">
                    <Button variant="outline" className="w-full">Try Once</Button>
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground/90 mb-3">Features included:</h4>
              <div className="space-y-2">
                {plan.features.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="h-4 w-4 text-[var(--accent-green)] shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-foreground/30 shrink-0" />
                    )}
                    <span className={`text-sm ${
                      feature.included ? 'text-foreground' : 'text-foreground/50'
                    }`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Comparison Table */}
      <div className="mt-16">
        <h3 className="text-xl font-semibold mb-6 text-center">Feature Comparison</h3>
        <div className="overflow-x-auto rounded-lg border border-border bg-background/20">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/40">
                <th className="px-4 py-4 text-left text-sm font-semibold">Features</th>
                {pricingData.map((plan) => (
                  <th key={plan.name} className="px-4 py-4 text-center text-sm font-semibold">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricingData[0].features.map((feature, featureIndex) => (
                <tr key={feature.name} className="border-b border-border/50">
                  <td className="px-4 py-3 text-sm font-medium">{feature.name}</td>
                  {pricingData.map((plan) => (
                    <td key={plan.name} className="px-4 py-3 text-center">
                      {plan.features[featureIndex].included ? (
                        <Check className="h-4 w-4 text-[var(--accent-green)] mx-auto" />
                      ) : (
                        <X className="h-4 w-4 text-foreground/30 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-12 text-center">
        <p className="text-sm text-foreground/70 mb-4">
          All plans include 24/7 uptime monitoring, data encryption, and compliance with major regulatory frameworks.
        </p>
        <p className="text-sm text-foreground/60">
          Need a custom solution? <button className="text-[var(--accent-green)] hover:underline">Contact our sales team</button> for volume discounts and enterprise features.
        </p>
      </div>
    </div>
  );
}
