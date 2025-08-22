"use client";

import { useEffect, useRef, useState } from "react";

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const [durationMs] = useState(7000); // deterministic 7s to avoid hydration drift

  useEffect(() => {
    let startTs: number | null = null;

    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;
      const pct = Math.min(100, Math.floor((elapsed / durationMs) * 100));
      setProgress(pct);
      
      if (pct >= 100) {
        // Wait a moment at 100% then call onComplete
        setTimeout(() => {
          onComplete();
        }, 500);
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [durationMs, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0f0f0f]" role="status" aria-live="polite" aria-label="Loading">
      <div className="w-[min(92vw,28rem)]">
        {/* Brand */}
        <div className="mb-6 flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-sm"
            style={{ background: "var(--accent-green, #DDDAD0)" }}
            aria-hidden
          />
          <span className="text-base font-semibold tracking-tight">PortFolio'25</span>
        </div>

        {/* Skeleton card */}
        <div className="rounded-lg border border-border/60 bg-background/40 p-4">
          <div className="h-6 w-3/5 animate-pulse rounded bg-foreground/10" />
          <div className="mt-3 h-3 w-full animate-pulse rounded bg-foreground/10" />
          <div className="mt-2 h-3 w-11/12 animate-pulse rounded bg-foreground/10" />
          <div className="mt-2 h-3 w-10/12 animate-pulse rounded bg-foreground/10" />

          {/* Progress bar */}
          <div className="mt-6">
            <StageLabel pct={progress} />
            <div className="h-2 w-full overflow-hidden rounded bg-foreground/10">
              <div
                className="h-full rounded"
                style={{
                  width: `${progress}%`,
                  background: "var(--accent-green, #DDDAD0)",
                  transition: "width 80ms linear",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StageLabel({ pct }: { pct: number }) {
  const stages = [
    { pct: 0, label: "Choosing" },
    { pct: 20, label: "Your" },
    { pct: 50, label: "Song" },
    { pct: 75, label: "..." },
    { pct: 100, label: "Welcome" },
  ];
  const current = stages.reduce((acc, s) => (pct >= s.pct ? s : acc), stages[0]);
  return (
    <div className="mb-2 flex items-center justify-between text-xs text-foreground/70">
      <span>
        {pct >= 100 ? stages[stages.length - 1].label : current.label}
      </span>
      <span>{pct}%</span>
    </div>
  );
}
