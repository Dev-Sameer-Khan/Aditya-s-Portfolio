"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroller() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.25, // a bit longer for buttery motion
      smoothWheel: true,
      touchMultiplier: 1.2, // extra oomph for mobile swipes
      wheelMultiplier: 0.9, // slightly gentler desktop wheel
      easing: (t: number) =>
        1 - Math.pow(1 - t, 3), // cubic ease-out for natural feel
      infinite: false, // keep normal scroll bounds
    });

    let raf: number;
    const rafLoop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(rafLoop);
    };
    raf = requestAnimationFrame(rafLoop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
