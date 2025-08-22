"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export function PricingCTA() {
  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Ready to Transform Your Compliance?</h2>
          <p className="mt-2 text-foreground/80">Join hundreds of firms who've already reduced costs and improved efficiency with our AI-driven RegTech platform.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/demo"><Button size="lg">Start Free Trial</Button></Link>
            <Link href="/schedule-demo"><Button size="lg" variant="outline">Schedule Demo</Button></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}




