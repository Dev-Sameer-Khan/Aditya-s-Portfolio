"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { BookOpen, Code2, PlugZap, ArrowRight } from "lucide-react";

export default function IntegrationGuidesPage() {
  return (
    <main>
      {/* 1. Hero Section */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Integration Guides</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              Step-by-step guides to help you connect our platform’s APIs, SDKs, and data pipelines to your existing workflows — fast, secure, and scalable.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <a href="#guides" className="inline-flex"><Button size="lg" className="gap-2"><BookOpen className="h-4 w-4" /> View All Guides</Button></a>
              <Link href="/docs" className="inline-flex"><Button size="lg" variant="outline" className="gap-2"><Code2 className="h-4 w-4" /> API Documentation</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button size="lg" variant="outline" className="gap-2"><PlugZap className="h-4 w-4" /> Contact Integration Support</Button></Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Overview */}
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Overview</h2>
            <p className="text-foreground/80">
              Whether you’re integrating compliance checks, fraud detection, expense optimization, or custom workflows, our Integration Guides provide
              tested patterns, sample code, and best practices. Designed for both in‑house developers and system integrators, the guides ensure smooth
              adoption from sandbox to production.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Key Topics & Guides List */}
      <section id="guides" className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <GuideBlock title="Compliance" items={[
              'Integrating AI-Based Membership Risk Scoring API',
              'Connecting Real-Time Trade Surveillance to OMS',
              'Automating Regulatory Reporting Submissions',
            ]} />
            <GuideBlock title="Banking" items={[
              'Fraud Detection with Entity Resolution API',
              'Anomaly Detection Webhooks for Transaction Monitoring',
            ]} />
            <GuideBlock title="Finance" items={[
              'Expense Optimization API with Spend Classification',
              'Vendor Contract Benchmark Automation',
            ]} />
            <GuideBlock title="Insurance & SME" items={[
              'Parametric Insurance Claims Processing API',
              'SME Credit Scoring Integration Patterns',
            ]} />
            <GuideBlock title="Developer Utilities" items={[
              'Authentication & SSO Setup (OAuth2, SAML)',
              'Event Streaming with WebSockets',
              'Webhooks & Asynchronous Processing',
              'Error Handling & Retry Logic',
            ]} />
          </div>
        </Container>
      </section>

      {/* 4. Architecture Diagram (textual) */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Architecture</h2></div>
          <div className="rounded-xl border border-border bg-background/40 p-5 text-sm text-foreground/80">
            <ul className="space-y-2">
              <li>Your App / System →</li>
              <li>API Gateway (Auth, rate limiting) →</li>
              <li>Feature Modules (Compliance, Banking, Finance, Insurance) →</li>
              <li>Data Storage & Audit Layer →</li>
              <li>Analytics & Reporting Dashboard</li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 5. Developer Resources */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            {[ 'Code Samples (Python, JavaScript, Java, Go)', 'SDKs (iOS, Android, Web, Server-side)', 'Testing Sandbox (Preloaded with sample data)', 'Postman Collections', 'CLI Tools' ]
              .map((t) => (<div key={t} className="rounded-lg border border-border bg-background/40 p-4">{t}</div>))}
          </div>
        </Container>
      </section>

      {/* 6. Best Practices */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Best Practices</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              {[ 'Secure API keys & rotate regularly', 'Use sandbox mode before going live', 'Implement retries with exponential backoff', 'Monitor integration health via API status endpoints', 'Use webhooks for event-driven workflows' ]
                .map((t) => (<li key={t} className="rounded-md border border-border bg-background/40 p-3">{t}</li>))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 7. Quick Start – Example */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Quick Start – Example: Connecting Fraud Detection API</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-3 text-sm">
              {[ 'Get API Key from Developer Console', 'Install SDK for your preferred language', 'Configure Webhook Endpoint for real-time alerts', 'Test with Sample Data using /fraud/test endpoint', 'Deploy & Monitor via dashboard' ]
                .map((s) => (<li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 8. Maintenance & Support */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="rounded-lg border border-border bg-background/40 p-4">Updated in sync with every platform release</div>
            <div className="rounded-lg border border-border bg-background/40 p-4">Versioned docs for backward compatibility</div>
            <div className="rounded-lg border border-border bg-background/40 p-4">Integration Support via Developer Slack & Email</div>
          </div>
        </Container>
      </section>

      {/* 9. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Start Your Integration Today</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <a href="#guides" className="inline-flex"><Button>View Guides</Button></a>
              <Link href="/login" className="inline-flex"><Button variant="outline" className="gap-2">Access Developer Console <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function GuideBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-5">
      <div className="font-semibold mb-2">{title}</div>
      <ul className="text-sm text-foreground/80 space-y-1">
        {items.map((i) => (<li key={i}>{i}</li>))}
      </ul>
    </div>
  );
}




