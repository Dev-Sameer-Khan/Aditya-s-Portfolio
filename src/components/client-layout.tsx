"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { PageLoader } from "@/components/page-loader";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  // Start false to match server HTML and avoid hydration mismatches
  const [isLoading, setIsLoading] = useState(false);

  // After mount, show loader only once per session
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("appHasLoaded")) {
        const id = requestAnimationFrame(() => setIsLoading(true));
        return () => cancelAnimationFrame(id);
      }
    } catch {}
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
    try {
      const evt = new Event("app:load-complete");
      window.dispatchEvent(evt);
      sessionStorage.setItem("appHasLoaded", "1");
    } catch {}
  };

  return (
    <>
      <Navbar />
      <div className="pt-0">{children}</div>
      {isLoading ? <PageLoader onComplete={handleLoadComplete} /> : null}
    </>
  );
}
