"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { TourVideo } from "@/components/tour-video";
import { Container } from "@/components/container";

export function FooterCTA() {
  const router = useRouter();
  const startDemo = () => router.push("/demo");
  return (
    <section className="border-t border-border/60 py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Ready to Transform Your Compliance?
          </h2>
          <p className="mt-2 text-foreground/80">Join hundreds of firms who've already reduced costs and improved efficiency with our AI-driven RegTech platform.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <TourVideo videoId="OoxyRIk2uqg" variant="primary" size="lg">Live Demo</TourVideo>
            <Button size="lg" variant="ghost" className="text-[var(--accent-green)] hover:text-[var(--accent-green)]/90" onClick={startDemo}>Guided Tour</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
