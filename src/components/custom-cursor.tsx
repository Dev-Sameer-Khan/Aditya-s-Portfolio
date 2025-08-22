"use client";

import { useEffect, useRef, useState } from "react";

const COLOR = "#57564F"; // primary color

export function CustomCursor() {
  // Hide on coarse pointers (touch devices)
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const fine = window.matchMedia("(pointer: fine)").matches;
      setEnabled(fine);
    }
  }, []);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return; // ✅ safe: hook call ho chuka hai, abhi skip kar sakte hain

    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    const onDown = () => { spawnPulse(); saberBurst(); };
    const onUp = () => {};

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    const tick = () => {
      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      pos.current.x += dx * 0.2;
      pos.current.y += dy * 0.2;
      const speed = Math.min(1, Math.hypot(dx, dy) / 28);
      const cur = cursorRef.current;
      if (cur) {
        cur.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
        cur.style.setProperty("--int", String(speed));
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  const spawnPulse = () => {
    const root = rootRef.current;
    if (!root) return;
    const pulse = document.createElement("span");
    pulse.className = "cursor-pulse-span";
    pulse.style.left = `${pos.current.x}px`;
    pulse.style.top = `${pos.current.y}px`;
    root.appendChild(pulse);
    pulse.addEventListener("animationend", () => pulse.remove(), { once: true });
  };

  const saberBurst = () => {
    const root = rootRef.current;
    if (!root) return;
    const saber = document.createElement("span");
    saber.className = "cursor-saber-span";
    saber.style.left = `${pos.current.x}px`;
    saber.style.top = `${pos.current.y}px`;
    root.appendChild(saber);
    saber.addEventListener("animationend", () => saber.remove(), { once: true });
  };

  // ✅ Rendering logic me check karo
  if (!enabled) return null;

  return (
    <div ref={rootRef} className="fixed left-0 top-0 z-[200] pointer-events-none hidden md:block" aria-hidden>
      <div
        ref={cursorRef}
        className="-translate-x-3 -translate-y-3 cursor-o"
        style={{ position: "fixed" }}
      >
        <span className="cursor-o-core" />
        <span className="cursor-o-halo" />
      </div>
    </div>
  );
}
