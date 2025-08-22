"use client";

import { Button } from "@/components/ui/button";
import { MiniFooter } from "@/components/mini-footer";
import { Container } from "@/components/container";
// Removed sections after hero on landing page
import { Play, Code2, Palette, Rocket, Music } from "lucide-react";
import { AutoGradientBackground } from "@/components/auto-gradient-background";
import { SpotifyLikePlayer } from "@/components/spotify-like-player";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { TourVideo } from "@/components/tour-video";

export default function Home() {
  const rootRef = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const [isFloating, setIsFloating] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [playerPos, setPlayerPos] = useState<{ left: number; top: number } | null>(null);
  const playerRef = useRef<HTMLDivElement | null>(null);
  const playerAreaRef = useRef<HTMLDivElement | null>(null);
  const [playerDragging, setPlayerDragging] = useState(false);
  const playerDragStart = useRef(0);
  const playerInitialLeft = useRef(0);
  const playerLeftRef = useRef(0);
  const maxLeftRef = useRef(0);
  const quickToLeftRef = useRef<((v: number) => gsap.core.Tween) | null>(null);
  const playerHoverRef = useRef(false);
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const playerSizeRef = useRef<{ width: number; height: number }>({ width: 360, height: 80 });
  const magnetActiveRef = useRef(false);
  // Works section state
  const projects = [
    { title: "Project Alpha", blurb: "Portfolio & Analytics", tags: ["Next.js", "Three.js", "GSAP"] },
    { title: "Project Beta", blurb: "Design System & Components", tags: ["Tailwind", "Motion", "A11y"] },
    { title: "Project Gamma", blurb: "Realtime Dashboard", tags: ["WebSockets", "Zustand", "Charts"] },
    { title: "Project Delta", blurb: "E‑commerce Microfrontends", tags: ["Federation", "React 18", "SWR"] },
  ] as const;
  const [currentProject, setCurrentProject] = useState(0);
  const [hoverProject, setHoverProject] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);
  const cardOffsetsRef = useRef<number[]>([]);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.fromTo(
      rootRef.current,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => {
          if (rootRef.current) gsap.set(rootRef.current, { clearProps: "transform" });
        },
      }
    );
  }, []);

  // Initialize horizontal position and quick setter for snappy GSAP updates
  useEffect(() => {
    const area = playerAreaRef.current;
    const el = playerRef.current;
    if (!area || !el) return;
    const areaRect = area.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    maxLeftRef.current = Math.max(0, areaRect.width - elRect.width);
    playerLeftRef.current = (areaRect.width - elRect.width) / 2;
    // Position centered and fade-pop in (avoid initial slide from left)
    gsap.set(el, { left: playerLeftRef.current, opacity: 0, scale: 0.98, clearProps: "transform" });
    gsap.to(el, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" });
    quickToLeftRef.current = gsap.quickTo(el, "left", {
      duration: 0.18,
      ease: "power3.out",
      overwrite: "auto",
    });

    // Listen for hover state from inner player to disable motion while interacting
    const onHover = (e: Event) => {
      const ce = e as CustomEvent<boolean>;
      playerHoverRef.current = Boolean(ce.detail);
    };
    window.addEventListener("player:hover", onHover as EventListener);
    return () => window.removeEventListener("player:hover", onHover as EventListener);
  }, []);

  // Re-center on resize keeping within bounds
  useEffect(() => {
    const onResize = () => {
      const area = playerAreaRef.current;
      const el = playerRef.current;
      if (!area || !el) return;
      const areaRect = area.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      maxLeftRef.current = Math.max(0, areaRect.width - elRect.width);
      playerLeftRef.current = Math.min(Math.max(playerLeftRef.current, 0), maxLeftRef.current);
      gsap.set(el, { left: playerLeftRef.current });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Auto-advance projects every 5s
  useEffect(() => {
    const id = setInterval(() => {
      setCurrentProject((i) => (i + 1) % projects.length);
    }, 5000);
    return () => clearInterval(id);
  }, [projects.length]);

  // Compute card offsets for smooth scrolling
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".work-card"));
    cardOffsetsRef.current = cards.map((c) => c.offsetLeft);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const el = scrollRef.current;
      if (!el) return;
      const cards = Array.from(el.querySelectorAll<HTMLElement>(".work-card"));
      cardOffsetsRef.current = cards.map((c) => c.offsetLeft);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Animate scroll to current project
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const target = cardOffsetsRef.current[currentProject] ?? 0;
    const proxy = { val: el.scrollLeft } as { val: number };
    gsap.to(proxy, {
      val: target,
      duration: 0.8,
      ease: "power2.inOut",
      onUpdate: () => {
        el.scrollLeft = proxy.val;
      },
    });
  }, [currentProject]);

  // Animate project name on change/hover
  useEffect(() => {
    if (!nameRef.current) return;
    gsap.fromTo(
      nameRef.current,
      { y: 12, opacity: 0, filter: "blur(4px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power2.out" }
    );
  }, [hoverProject, currentProject]);

  // Drag-to-scroll for works strip
  const [worksDragging, setWorksDragging] = useState(false);
  const worksDragStart = useRef(0);
  const worksScrollStart = useRef(0);
  const onWorksPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    setWorksDragging(true);
    worksDragStart.current = e.clientX;
    worksScrollStart.current = el.scrollLeft;
    el.setPointerCapture?.(e.pointerId);
  };
  const onWorksPointerLeave: React.PointerEventHandler<HTMLDivElement> = () => {
    if (worksDragging) setWorksDragging(false);
  };
  useEffect(() => {
    if (!worksDragging) return;
    const onMove = (e: PointerEvent) => {
      const el = scrollRef.current;
      if (!el) return;
      const dx = e.clientX - worksDragStart.current;
      el.scrollLeft = worksScrollStart.current - dx;
    };
    const onUp = () => setWorksDragging(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [worksDragging]);

  // Keep playlist sticky; disable floating mode
  useEffect(() => {}, []);

  // Initialize position at bottom-right when entering floating mode
  useEffect(() => {
    if (!isFloating || playerPos) return;
    const el = playerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      playerSizeRef.current = { width: rect.width || 360, height: rect.height || 80 };
    }
    const smallest = 96; // square size for floating mini-player
    const left = Math.max(8, window.innerWidth - smallest - 16);
    const top = Math.max(8, window.innerHeight - smallest - 16);
    setPlayerPos({ left, top });
  }, [isFloating, playerPos]);

  // Drag handlers for floating mini-player
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const { x, y } = dragOffsetRef.current;
      const w = 96, h = 96;
      const nextLeft = Math.max(0, Math.min(window.innerWidth - w, e.clientX - x));
      const nextTop = Math.max(0, Math.min(window.innerHeight - h, e.clientY - y));
      setPlayerPos({ left: nextLeft, top: nextTop });
    };
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  const handlePlayerPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    // Horizontal drag within area regardless of floating
    const area = playerAreaRef.current;
    const el = playerRef.current;
    if (!area || !el) return;
    // Do not start drag if interacting with controls inside player
    if ((e.target as HTMLElement)?.closest('.no-drag')) return;
    playerDragStart.current = e.clientX;
    playerInitialLeft.current = playerLeftRef.current;
    setPlayerDragging(true);
    el.setPointerCapture?.(e.pointerId);
  };

  // X-axis drag movement
  useEffect(() => {
    if (!playerDragging) return;
    const onMove = (e: PointerEvent) => {
      const area = playerAreaRef.current;
      const el = playerRef.current;
      if (!area || !el) return;
      const areaRect = area.getBoundingClientRect();
      const delta = e.clientX - playerDragStart.current;
      const raw = playerInitialLeft.current + delta;
      const clamped = Math.min(Math.max(raw, 0), maxLeftRef.current);
      playerLeftRef.current = clamped;
      quickToLeftRef.current?.(clamped);
    };
    const onUp = () => setPlayerDragging(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, [playerDragging]);

  // Magnetic logic: when cursor is within ~10cm of outer boundary → attract toward cursor;
  // when cursor is inside the player bounds OR outside that radius → snap back to center.
  useEffect(() => {
    const area = playerAreaRef.current;
    const el = playerRef.current as HTMLElement | null;
    if (!area || !el) return;

    const thresholdPx = 380; // approx 10 cm on typical displays
    const onMove = (e: PointerEvent) => {
      if (playerDragging) return; // don't interfere while dragging
      const areaRect = area.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const cursorX = e.clientX;
      // Distance to outer boundary horizontally (left or right edge)
      const leftEdge = elRect.left;
      const rightEdge = elRect.right;
      const distLeft = Math.abs(cursorX - leftEdge);
      const distRight = Math.abs(cursorX - rightEdge);
      const centerLeft = Math.min(Math.max((areaRect.width - elRect.width) / 2, 0), maxLeftRef.current);
      const insideBounds = cursorX >= leftEdge && cursorX <= rightEdge;
      const withinRing = distLeft <= thresholdPx || distRight <= thresholdPx;

      // If cursor is inside player bounds OR completely outside the radius area, snap to center
      if (insideBounds || (!withinRing)) {
        magnetActiveRef.current = false;
        playerLeftRef.current = centerLeft;
        quickToLeftRef.current?.(centerLeft);
        return;
      }

      // Otherwise, cursor within the ring around outer boundary → attract
      if (withinRing) {
        const targetLeft = Math.min(
          Math.max(cursorX - areaRect.left - elRect.width / 2, 0),
          maxLeftRef.current
        );
        magnetActiveRef.current = true;
        quickToLeftRef.current?.(targetLeft);
        playerLeftRef.current = targetLeft;
      }
    };
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => area.removeEventListener("pointermove", onMove);
  }, [playerDragging]);

  // Return to original centered position when cursor leaves the area
  useEffect(() => {
    const area = playerAreaRef.current;
    const el = playerRef.current as HTMLElement | null;
    if (!area || !el) return;

    const onLeave = () => {
      if (playerDragging) return;
      const areaRect = area.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const center = Math.min(
        Math.max((areaRect.width - elRect.width) / 2, 0),
        maxLeftRef.current
      );
      playerLeftRef.current = center;
      quickToLeftRef.current?.(center);
    };
    area.addEventListener("pointerleave", onLeave);
    area.addEventListener("mouseleave", onLeave);
    return () => {
      area.removeEventListener("pointerleave", onLeave);
      area.removeEventListener("mouseleave", onLeave);
    };
  }, [playerDragging]);

  const displayedName = projects[hoverProject ?? currentProject].title;

  const goToDemo = () => {
    if (!rootRef.current) return router.push("/demo");
    gsap.to(rootRef.current, { opacity: 0, y: 8, duration: 0.35, ease: "power2.in", onComplete: () => router.push("/demo") });
  };

  return (
    <main ref={rootRef} className="relative min-h-screen overflow-hidden no-scroll-y overscroll-none select-none">
      {/* Auto-moving green radial gradients */}
      <AutoGradientBackground />

      <Container className="relative flex min-h-screen flex-col overflow-hidden items-center justify-center text-center py-4 sm:py-8">

        {/* Supportive left-side geometric shapes */}
        <div
            aria-hidden
          className="pointer-events-none absolute left-0 bottom-12 z-0 hidden sm:flex flex-col gap-6"
        >
          <div className="size-9 border border-foreground/20/ rounded-sm rotate-45 opacity-50" />
          <div className="size-6 border border-foreground/20 rounded-sm rotate-45 opacity-40 translate-x-6" />
          <div className="size-12 border border-foreground/15 rounded-sm rotate-45 opacity-30 -translate-x-2" />
        </div>

        {/* Centered hero content with details */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-h-full">
        <div className="relative z-10 py-0 flex flex-col items-center text-center w-full">
          {/* Spotify playlist embed (keeps same width/position) */}
          <div className="mb-4 sm:mb-6 md:mb-8 w-full">
              <div ref={playerAreaRef} className="relative h-16 sm:h-20">
                <div
                  ref={playerRef}
                  onPointerDown={handlePlayerPointerDown}
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20 block w-[calc(100%-2rem)] sm:w-full max-w-xs sm:max-w-xl rounded-lg border border-border bg-background/70 backdrop-blur shadow-lg overflow-hidden cursor-grab active:cursor-grabbing morph-smooth"
                >
                  <SpotifyLikePlayer />
                </div>
            </div>
          </div>
          <h1 className="max-w-[20ch] sm:max-w-[22ch] font-bold tracking-tight text-balance leading-[0.95] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white">
            DESIGN & <span className="font-serif italic saber-text" style={{ ['--saber-duration' as any]: `6s` }}>DEVELOP</span> TOGETHER.
          </h1>
          <p className="mt-4 sm:mt-6 max-w-[60ch] sm:max-w-[68ch] text-sm sm:text-base lg:text-lg text-[#CCCCCC]">
            Bridging the gap between beautiful design and powerful development. I create digital experiences that look stunning and perform flawlessly.
          </p>

          {/* Key highlights */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 w-full max-w-4xl">
            <div className="rounded-md border border-border bg-background/40 px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3 justify-center text-sm sm:text-base text-[#CCCCCC]">
              <Palette className="h-4 w-4 sm:h-5 sm:w-5 text-[#57564F]" /> UI/UX Design
            </div>
            <div className="rounded-md border border-border bg-background/40 px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3 justify-center text-sm sm:text-base text-[#CCCCCC]">
              <Code2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#57564F]" /> Frontend Development
            </div>
            <div className="rounded-md border border-border bg-background/40 px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3 justify-center text-sm sm:text-base text-[#CCCCCC]">
              <Rocket className="h-4 w-4 sm:h-5 sm:w-5 text-[#57564F]" /> Full-Stack Solutions
            </div>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" className="w-full sm:w-auto bg-[#DDDAD0] text-black hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]" onClick={() => window.open("https://www.visualab.studio/", "_blank")}>Studio</Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]" onClick={() => router.push('/schedule-demo')} aria-label="Go to contact page">
              <span className="inline-flex items-center gap-2"><Play className="h-4 w-4" /> Contact</span>
            </Button>
          </div>

          
        </div>
          </div>
      {/* removed video overlay */}
      </Container>
      
      {/* Footer covering full page width */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <MiniFooter />
      </div>
      {/* Removed sections after hero */}
    </main>
  );
}
