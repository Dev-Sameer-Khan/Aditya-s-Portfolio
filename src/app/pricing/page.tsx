"use client";

import { Container } from "@/components/container";
import { PricingPlans } from "@/components/pricing-plans";
import { PricingCTA } from "@/components/pricing-cta";
import { useState } from "react";

export default function PricingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Flexible Pricing for Every Broker & Firm
            </h1>
            <p className="mt-3 text-foreground/80">
              Transparent pricing for SMEs and enterprises. Start on pay‑as‑you‑go and scale to full platform access or custom infrastructure when ready.
            </p>
          </div>
        </Container>
      </section>

      {/* Plans */}
      <section className="py-16">
        <Container>
          <PricingPlans />
        </Container>
      </section>

      {/* CTA after pricing */}
      <PricingCTA />

      {/* Billing & FAQs */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Billing & Invoicing</h2>
            <p className="mt-2 text-foreground/80">Clear options and detailed breakdowns inspired by leading pricing pages.</p>
          </div>

          {/* Three-up in-depth cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Subscriptions</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Monthly or annual billing options for subscriptions.</li>
                <li>• Pro‑rated on upgrade; fair cancelation terms.</li>
                <li>• GST invoicing supported.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Usage metrics</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Usage metrics available in the dashboard for pay‑as‑you‑go.</li>
                <li>• Daily and monthly usage exports (CSV/API).</li>
                <li>• Alerts for approaching usage thresholds.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Invoices</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Invoices issued in PDF and sent via email.</li>
                <li>• Line‑item detail with taxes and adjustments.</li>
                <li>• Billing contacts and PO numbers supported.</li>
              </ul>
            </div>
          </div>

          {/* Estimators: Single vs Multi Use Case */}
          <Estimators />
        </Container>
      </section>

      {/* Security & Compliance (in‑depth) */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Security & Compliance</h2>
            <p className="mt-2 text-foreground/80">Enterprise‑grade controls, built‑in.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Encryption</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Data encrypted in transit and at rest.</li>
                <li>• Key rotation and TLS 1.2+ enforced.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Isolation</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Multi‑tenant isolation with logical separation.</li>
                <li>• Per‑tenant rate limits and quotas.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="font-medium mb-2">Audit & Controls</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                <li>• Audit logs available across all tiers.</li>
                <li>• Role‑based access controls (RBAC).</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 rounded-xl border border-border bg-background/30 p-5 text-sm text-center text-[var(--accent-green)]/80">
            Compliance badges: ISO 27001 • SOC 2 (in progress) • GDPR‑ready • SEBI guidance aligned
          </div>
        </Container>
      </section>
    </main>
  );
}

function Estimators() {
  const [plan, setPlan] = useState<"single" | "multi">("single");
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");
  const [events, setEvents] = useState(40);

  // Simple price model (illustrative only)
  const baseSingle = 12000; // per month
  const baseMulti = 36000; // per month
  const usageRateSingle = 120; // per 1k events
  const usageRateMulti = 80; // per 1k events
  const discount = cycle === "annual" ? 0.85 : 1;
  const base = (plan === "single" ? baseSingle : baseMulti) * discount;
  const usage = Math.round((plan === "single" ? usageRateSingle : usageRateMulti) * (events / 10));
  const subtotal = base + usage;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-xl border border-border bg-background/40 p-5">
        <div className="font-medium mb-3">Cost estimator (illustrative)</div>
        <div className="grid grid-cols-1 gap-3 text-sm">
          <label className="flex items-center justify-between gap-3">Plan
            <select value={plan} onChange={(e) => setPlan(e.target.value as any)} className="rounded-md border border-border bg-background/50 px-2 py-1">
              <option value="single">Single Use Case</option>
              <option value="multi">Multi Use Case</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">Billing cycle
            <select value={cycle} onChange={(e) => setCycle(e.target.value as any)} className="rounded-md border border-border bg-background/50 px-2 py-1">
              <option value="monthly">Monthly</option>
              <option value="annual">Annual (save 15%)</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">Monthly events (×1k)
            <input type="range" min={0} max={100} value={events} onChange={(e) => setEvents(Number(e.target.value))} className="w-40" />
          </label>
          <div className="text-foreground/80">Estimated monthly bill: <span className="font-semibold">₹{total.toLocaleString("en-IN")}</span></div>
          <div className="text-xs text-foreground/60">Note: For guidance only. Actuals shown in your dashboard.</div>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-background/40 p-5">
        <div className="font-medium mb-3">Billing summary example</div>
        <div className="overflow-hidden rounded border border-border/60">
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-b border-border/50"><td className="px-3 py-2">Subscription ({plan === 'single' ? 'Single Use Case' : 'Multi Use Case'})</td><td className="px-3 py-2 text-right">₹{base.toLocaleString("en-IN")}</td></tr>
              <tr className="border-b border-border/50"><td className="px-3 py-2">Usage (events)</td><td className="px-3 py-2 text-right">₹{usage.toLocaleString("en-IN")}</td></tr>
              <tr className="border-b border-border/50"><td className="px-3 py-2">Taxes (18%)</td><td className="px-3 py-2 text-right">₹{taxes.toLocaleString("en-IN")}</td></tr>
              <tr><td className="px-3 py-2 font-medium">Total</td><td className="px-3 py-2 text-right font-semibold">₹{total.toLocaleString("en-IN")}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
