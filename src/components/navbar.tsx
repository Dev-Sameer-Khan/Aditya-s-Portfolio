"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const brandRef = React.useRef<HTMLSpanElement | null>(null);
  const router = useRouter();

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const burstBrand = () => {
    const el = brandRef.current;
    if (!el) return;
    const span = document.createElement("span");
    span.className = "brand-saber";
    el.appendChild(span);
    span.addEventListener("animationend", () => span.remove(), { once: true });
  };

  return (
    <>
      {/* Background blur overlay when mobile menu is open */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      
      <div
        className="fixed inset-x-0 top-0 z-50 pointer-events-none"
        role="navigation"
        aria-label="Primary"
      >
      <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 py-2 sm:py-3">
        <div
          className={
            "pointer-events-auto w-full grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_30px_rgba(0,0,0,0.12)] transition-all" +
            (isScrolled ? " bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.24)]" : "")
          }
        >
          <div className="min-w-0 justify-self-start">
          <Link href="/" className="text-base sm:text-lg font-semibold tracking-tight">
              <span className="inline-flex items-center gap-2 relative" onClick={burstBrand}>
              <span ref={brandRef} className="relative inline-flex h-3 w-3 items-center justify-center" aria-hidden>
                <span className="brand-dot absolute inset-0" style={{ ['--brand-blink' as any]: `28s` }} />
              </span>
              Adi
            </span>
          </Link>
          </div>

        <nav className="hidden lg:flex items-center gap-1 sm:gap-2 justify-self-center" aria-label="Primary">
          <button 
            className="px-1.5 sm:px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-foreground/80 hover:text-foreground transition-colors"
            onClick={() => router.push("/works")}
          >
            Works
          </button>
          <button 
            className="px-1.5 sm:px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-foreground/80 hover:text-foreground transition-colors"
            onClick={() => router.push("/about")}
          >
            About
          </button>
          <button 
            className="px-1.5 sm:px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-foreground/80 hover:text-foreground transition-colors"
            onClick={() => router.push("/schedule-demo")}
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 justify-self-end">
          <Button
            className="hidden sm:inline-flex text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] hover:brightness-110 transition-all hover:-translate-y-0.5"
            variant="primary"
            onClick={() => router.push("/join-up")}
          >
            Let's Connect
          </Button>

          {/* Mobile menu button */}
          <Button
            className="lg:hidden text-xs px-3 py-1.5 hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]"
            variant="outline"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            Menu
          </Button>
        </div>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 relative z-[999] pointer-events-none"
        >
          <div className="px-4 py-4">
            <div className="flex flex-col gap-3">
              <button 
                className="py-2 pointer-events-auto text-base text-foreground/90 hover:text-foreground transition-colors text-left" 
                onClick={() => { setMobileOpen(false); router.push("/works"); }}
              >
                Works
              </button>

              <button 
                className="py-2 pointer-events-auto text-base text-foreground/90 hover:text-foreground transition-colors text-left" 
                onClick={() => { setMobileOpen(false); router.push("/about"); }}
              >
                About
              </button>

              <button 
                className="py-2 pointer-events-auto text-base text-foreground/90 hover:text-foreground transition-colors text-left" 
                onClick={() => { setMobileOpen(false); router.push("/schedule-demo"); }}
              >
                Contact
              </button>
              <div className="mt-2 flex items-center gap-2">
                <Button
                  className="flex-1 pointer-events-auto text-sm py-2.5 shadow hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] hover:brightness-110 transition-all hover:-translate-y-0.5"
                  onClick={() => { setMobileOpen(false); router.push("/join-up"); }}
                >
                  Let's Connect
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
    </>
  );
}


