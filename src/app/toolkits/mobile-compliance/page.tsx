"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Smartphone, Download, BookOpen, Shield, Bell, Scan, KeyRound, CloudUpload, ArrowRight } from "lucide-react";

export default function MobileComplianceToolkitPage() {
  return (
    <main>
      {/* 1. Hero Section */}
      <section className="border-b border-border/60 py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Mobile Compliance Toolkit</h1>
            <p className="mt-3 text-foreground/80 max-w-[80ch] mx-auto">
              A complete developer toolkit for building secure, mobile‑first compliance apps — from attestation capture to document scanning — for iOS and Android.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button size="lg" className="gap-2"><Download className="h-4 w-4" /> Download iOS SDK</Button></Link>
              <Link href="#" className="inline-flex"><Button size="lg" className="gap-2"><Download className="h-4 w-4" /> Download Android SDK</Button></Link>
              <Link href="/docs" className="inline-flex"><Button size="lg" variant="outline" className="gap-2"><BookOpen className="h-4 w-4" /> View API Docs</Button></Link>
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
              The Mobile Compliance Toolkit gives developers all the resources to integrate compliance workflows directly into mobile apps. Includes offline‑first functionality, secure sync, and push‑based task delivery to ensure compliance from anywhere.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Key Features */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Key Features</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FeatureCard icon={<CloudUpload className="h-5 w-5" />} title="Offline Mode">Tasks & data sync automatically when back online.</FeatureCard>
            <FeatureCard icon={<Bell className="h-5 w-5" />} title="Push Notifications">Trigger attestations, approvals, and reminders.</FeatureCard>
            <FeatureCard icon={<Scan className="h-5 w-5" />} title="Document Capture">Built‑in scanner with OCR and encryption.</FeatureCard>
            <FeatureCard icon={<KeyRound className="h-5 w-5" />} title="SSO Integration">Secure login with enterprise identity providers.</FeatureCard>
            <FeatureCard icon={<Shield className="h-5 w-5" />} title="Regulatory Data Sync">Always up‑to‑date compliance rulesets.</FeatureCard>
            <FeatureCard icon={<Smartphone className="h-5 w-5" />} title="Native Components">Pre‑built UIs for attestations, checklists, approvals.</FeatureCard>
          </div>
        </Container>
      </section>

      {/* 4. Architecture Diagram (textual flow) */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Architecture</h2></div>
          <div className="rounded-xl border border-border bg-background/40 p-5 text-sm text-foreground/80">
            <ul className="space-y-2">
              <li>Mobile App (iOS/Android) →</li>
              <li>Mobile SDK (Compliance Toolkit) →</li>
              <li>Secure API Gateway →</li>
              <li>Compliance Engine (Risk scoring, audit trail, evidence storage) →</li>
              <li>Admin Dashboard (Monitoring, reporting, alerts)</li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 5. Developer Resources */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Developer Resources</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <ResourceCard title="SDK Downloads" desc="iOS / Android" href="#" />
            <ResourceCard title="API Documentation" desc="Compliance endpoints" href="/docs" />
            <ResourceCard title="Sample Apps" desc="React Native, Kotlin, Swift" href="#" />
            <ResourceCard title="UI Components Library" desc="Pre‑built attestations, checklists, approvals" href="#" />
            <ResourceCard title="Security Guide" desc="Data encryption, cert pinning, secure storage" href="#" />
            <ResourceCard title="Sandbox Environment" desc="Test without impacting prod" href="#" />
          </div>
        </Container>
      </section>

      {/* 6. Example Use Cases */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Example Use Cases</h2></div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-foreground/80">
            {["Attestation Workflows: Employees submit attestations from anywhere.","Field Compliance Checks: Capture geo‑tagged evidence in real time.","Mobile Audits: Run full audit checklists on a tablet device.","On‑the‑go Regulatory Approvals: Push approvals to executives securely."]
              .map((t)=> (<li key={t} className="rounded-md border border-border bg-background/40 p-3">{t}</li>))}
          </ul>
        </Container>
      </section>

      {/* 7. Integration Steps */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Integration Steps</h2></div>
          <ol className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 text-sm">
            {["Download SDK for your platform.","Register App in Developer Console.","Configure Authentication (OAuth2/SSO).","Embed Components for attestations, checklists, approvals.","Test & Deploy to your mobile environment."]
              .map((s)=> (<li key={s} className="rounded-md border border-border bg-background/40 p-4">{s}</li>))}
          </ol>
        </Container>
      </section>

      {/* 8. Maintenance & Updates */}
      <section className="py-16 border-t border-border/60">
        <Container>
          <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">Maintenance & Updates</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-lg border border-border bg-background/40 p-4">Continuous Delivery: SDK updates every 2 weeks.</div>
            <div className="rounded-lg border border-border bg-background/40 p-4">Backward Compatibility: No breaking changes without notice.</div>
            <div className="rounded-lg border border-border bg-background/40 p-4">Changelog: Maintained in Developer Docs.</div>
          </div>
        </Container>
      </section>

      {/* 9. Bottom CTA */}
      <section className="py-12">
        <Container>
          <div className="rounded-xl border border-border bg-background/40 p-6 text-center">
            <div className="text-xl font-semibold">Start Building Mobile Compliance Apps Today</div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <Link href="#" className="inline-flex"><Button>Download SDK</Button></Link>
              <Link href="/schedule-demo" className="inline-flex"><Button variant="outline" className="gap-2">Join Developer Slack <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-5">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">{icon}</span>
        <div className="min-w-0">
          <div className="font-semibold leading-tight">{title}</div>
          <div className="text-sm text-foreground/80">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ResourceCard({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <Link href={href} className="group rounded-lg border border-border bg-background/40 p-5 hover:-translate-y-0.5 hover:shadow-md transition-all text-sm">
      <div className="font-medium">{title}</div>
      <div className="text-foreground/80">{desc}</div>
      <span className="mt-3 inline-flex items-center gap-2 text-[var(--accent-green)]">Open <ArrowRight className="h-4 w-4" /></span>
    </Link>
  );
}




