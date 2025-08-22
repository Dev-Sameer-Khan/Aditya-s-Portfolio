"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface TourVideoProps {
  videoId: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

export function TourVideo({
  videoId,
  children,
  variant = "outline",
  size = "lg",
  className,
  ariaLabel = "Open guided tour video",
}: TourVideoProps) {
  const [open, setOpen] = useState(false);

  // ESC to close; avoid global scroll lock to prevent side effects
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <Button
        size={size}
        variant={variant}
        className={className}
        onClick={() => setOpen(true)}
        aria-label={ariaLabel}
        type="button"
      >
        {children ?? "Watch Guided Tour"}
      </Button>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] grid place-items-center"
              role="dialog"
              aria-modal
              aria-label="Guided tour video"
            >
              <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                aria-hidden
                onClick={() => setOpen(false)}
              />
              <div className="relative w-[92vw] max-w-4xl aspect-video rounded-xl overflow-hidden border border-border bg-black shadow-2xl">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/70 text-white hover:bg-black/80"
                >
                  <X className="h-5 w-5" />
                </button>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
                  title="Guided tour video"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}




