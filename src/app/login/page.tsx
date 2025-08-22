"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ContextMenu, ContextMenuItem } from "@/components/ui/context-menu";
import { gsap } from "gsap";
import Link from "next/link";

export default function LoginPage() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(cardRef.current, { y: 16, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" });
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder submit
  };

  return (
    <main className="min-h-[100dvh] grid place-items-center">
      <Container>
        <div className="mx-auto w-full max-w-md">
          <div ref={cardRef} className="rounded-xl border border-border bg-background/50 backdrop-blur p-6 shadow-lg">
            <div className="mb-6 text-center">
              <div className="inline-flex items-center gap-2 font-semibold text-base">
                <span className="inline-block h-3 w-3 rounded-sm bg-[var(--accent-green)]" aria-hidden />
                RegTech
              </div>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight">Welcome back</h1>
              <p className="text-sm text-foreground/70">Sign in to continue</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-foreground/70 mb-1">Email</label>
                <Input type="email" placeholder="you@gmail.com" required autoComplete="email" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs text-foreground/70">Password</label>
                  <button type="button" className="text-xs text-[var(--accent-green)] hover:underline" onClick={() => setShowPassword((v) => !v)}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <Input type={showPassword ? "text" : "password"} placeholder="••••••••" required autoComplete="current-password" />
              </div>

              <Button type="submit" size="lg" className="w-full">Log In</Button>

              <div className="relative">
                <div className="my-3 text-center text-xs text-foreground/60">or</div>
                <Button type="button" variant="outline" className="w-full">Continue with Google</Button>
                <div className="mt-2 text-[10px] text-foreground/60 text-center">We never post without permission.</div>
              </div>
            </form>

            <div className="mt-6 flex items-center justify-between text-xs text-foreground/70">
              <Link href="#" className="hover:underline">Forgot password?</Link>
              <Link href="#" className="hover:underline">Create an account</Link>
            </div>

            <div className="mt-6 flex items-center justify-end">
              <ContextMenu trigger={<Button variant="ghost" size="sm">More</Button>}>
                <ContextMenuItem onClick={() => alert("Help")}>Help</ContextMenuItem>
                <ContextMenuItem onClick={() => alert("Privacy")}>Privacy</ContextMenuItem>
                <ContextMenuItem onClick={() => alert("Terms")}>Terms</ContextMenuItem>
              </ContextMenu>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}




