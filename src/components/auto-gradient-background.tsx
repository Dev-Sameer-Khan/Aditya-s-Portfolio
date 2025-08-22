"use client";

import { useEffect, useRef } from "react";

// Animated multi-blob background: blobs spawn, float, and fade in/out automatically
export function AutoGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = parentRef.current;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);

    type Blob = {
      x: number; y: number; r: number; vx: number; vy: number;
      age: number; life: number; // seconds
      hue: number;
    };

    const blobs: Blob[] = [];
    const MAX_BLOBS = 18;

    const spawnBlob = () => {
      const r = 60 + Math.random() * 120;
      const b: Blob = {
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        vx: (Math.random() * 2 - 1) * 20,
        vy: (Math.random() * 2 - 1) * 20,
        age: 0,
        life: 5 + Math.random() * 7,
        hue: 152,
      };
      blobs.push(b);
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * DPR);
      canvas.height = Math.floor(height * DPR);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      while (blobs.length < MAX_BLOBS) spawnBlob();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = "blur(18px)";

      const dt = 1 / 60;
      if (blobs.length < MAX_BLOBS && Math.random() < 0.05) spawnBlob();

      for (let i = blobs.length - 1; i >= 0; i--) {
        const b = blobs[i];
        b.age += dt;
        b.vx += (Math.random() * 2 - 1) * 0.8;
        b.vy += (Math.random() * 2 - 1) * 0.8;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < -100) b.x = width + 100;
        if (b.x > width + 100) b.x = -100;
        if (b.y < -100) b.y = height + 100;
        if (b.y > height + 100) b.y = -100;

        const p = b.age / b.life;
        const alpha = Math.max(0, Math.sin(Math.PI * p)) * 0.22;

        const grad = ctx.createRadialGradient(b.x, b.y, b.r * 0.1, b.x, b.y, b.r);
        grad.addColorStop(0, `rgba(243,245,250,${alpha})`);
        grad.addColorStop(1, `rgba(243,245,250,0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();

        if (b.age >= b.life) blobs.splice(i, 1);
      }

      ctx.filter = "none";
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(animate);
    };

    resize();
    raf = requestAnimationFrame(animate);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <div ref={parentRef} className="absolute inset-0 -z-10">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

