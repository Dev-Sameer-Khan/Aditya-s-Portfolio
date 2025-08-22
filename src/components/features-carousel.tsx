"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Sparkles, ActivitySquare, ClipboardCheck, Smartphone, FileDown, ShieldAlert, PiggyBank, Umbrella, Building2 } from "lucide-react";

const featuresData = [
  { 
    Icon: Sparkles, 
    title: "AI-Based Membership Risk Scoring", 
    desc: "Fast, accurate onboarding decisions with explainable risk factors.",
    details: "Our machine learning algorithms analyze 50+ data points to provide instant risk assessments with full transparency into decision factors."
  },
  { 
    Icon: ActivitySquare, 
    title: "Real-Time Trade Surveillance", 
    desc: "Detect market manipulation instantly with streaming analytics.",
    details: "Process millions of trades per second with pattern recognition that identifies suspicious activities before they impact your firm."
  },
  { 
    Icon: ClipboardCheck, 
    title: "Automated Compliance Checklist", 
    desc: "Dynamic checklists that adapt to regulations and products.",
    details: "Smart workflows that automatically update based on regulatory changes and your specific product mix, reducing manual overhead by 80%."
  },
  { 
    Icon: Smartphone, 
    title: "Mobile-First Compliance Tools", 
    desc: "Capture attestations, approvals, and documents anywhere.",
    details: "Native mobile apps with offline capability ensure compliance processes never stop, even when connectivity is limited."
  },
  { 
    Icon: FileDown, 
    title: "One-Click Regulatory Reporting", 
    desc: "Generate regulator-ready reports and audit packs in seconds.",
    details: "Pre-built templates for major regulators with automated data validation and digital signatures save hours per month."
  },
  {
    Icon: ShieldAlert,
    title: "Fraud Detection",
    desc: "Graph and anomaly models uncover synthetic IDs and collusion.",
    details: "Entity resolution, velocity checks, and device reuse patterns surface suspicious clusters for investigation."
  },
  {
    Icon: PiggyBank,
    title: "Expense Optimization",
    desc: "Classify spend, flag variance, and automate allocation.",
    details: "Benchmarks and variance alerts help renegotiate contracts; automated allocation improves chargeback accuracy."
  },
  {
    Icon: Umbrella,
    title: "Parametric Coverage Automation",
    desc: "Dynamic pricing, parametric triggers, instant claims.",
    details: "Event feeds and policy logic enable on‑demand products with rapid payouts and compliance at scale."
  },
  {
    Icon: Building2,
    title: "SME Finance Suite",
    desc: "Alternative scoring, invoice factoring, RBF, liquidity.",
    details: "Use transaction, social, and supply‑chain signals to underwrite quickly and forecast cash flow proactively."
  },
];

export function FeaturesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuresData.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const startAutoPlay = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(nextSlide, 5000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  useEffect(() => {
    if (!carouselRef.current) return;

    const slides = slidesRef.current;
    if (slides.length === 0) return;

    // Kill existing timeline
    if (tlRef.current) tlRef.current.kill();

    // Create new timeline
    tlRef.current = gsap.timeline();

    // Animate out current slides
    tlRef.current.to(slides, {
      opacity: 0,
      x: -50,
      duration: 0.3,
      ease: "power2.out"
    });

    // Animate in new slide
    tlRef.current.to(slides[currentIndex], {
      opacity: 1,
      x: 0,
      duration: 0.5,
      ease: "power2.out"
    });

  }, [currentIndex]);

  return (
    <div 
      className="relative"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      <div ref={carouselRef} className="relative overflow-hidden">
        <div className="relative h-[320px] sm:h-[280px]">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) slidesRef.current[index] = el;
              }}
              className={`absolute inset-0 opacity-0 ${index === currentIndex ? 'opacity-100' : ''}`}
            >
              <div className="rounded-lg border border-border bg-background/40 p-6 h-full flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)] shrink-0">
                    <feature.Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg leading-tight mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground/80 mb-3">{feature.desc}</p>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground/70 leading-relaxed">{feature.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6 gap-2">
        {featuresData.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-[var(--accent-green)] w-8' 
                : 'bg-foreground/20 hover:bg-foreground/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1 bg-foreground/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-[var(--accent-green)] rounded-full transition-all duration-[5000ms] ease-linear"
          style={{
            width: currentIndex === featuresData.length - 1 ? '100%' : `${((currentIndex + 1) / featuresData.length) * 100}%`
          }}
        />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + featuresData.length) % featuresData.length)}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
        aria-label="Previous slide"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      
      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % featuresData.length)}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
        aria-label="Next slide"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}
