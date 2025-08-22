"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
import { Quote, Star, TrendingUp, Shield, Clock } from "lucide-react";

const testimonialsData = [
  {
    quote: "RegTech transformed our compliance workflow completely. We cut compliance costs by 60% and reduced manual oversight by 80%. The AI risk scoring is incredibly accurate.",
    author: "Aisha Sharma",
    role: "Chief Compliance Officer",
    company: "HDFC Securities",
    metric: "60% cost reduction",
    avatar: "AS",
    rating: 5
  },
  {
    quote: "The Real‑Time Trade Surveillance and Fraud Detection combo flagged a synthetic ID ring within days. We block high‑risk transactions in real time without noisy alerts.",
    author: "Rohit Menon",
    role: "Head of Risk Management", 
    company: "ICICI Bank",
    metric: "₹26.4 Cr blocked",
    avatar: "RM",
    rating: 5
  },
  {
    quote: "We started with Single Use for Expense Optimization and upgraded to Multi Use after 6 weeks. Benchmarks and variance alerts paid for the platform in month one.",
    author: "Neha Gupta",
    role: "Managing Director",
    company: "Tata Capital",
    metric: "₹10.5 L/Q saved",
    avatar: "NG",
    rating: 5
  },
  {
    quote: "Automated Checklists and One‑Click Reporting cut 40+ hours of reporting time. Mobile attestations keep our teams audit‑ready on the go.",
    author: "Arjun Iyer",
    role: "Operations Manager",
    company: "Kotak Securities",
    metric: "42 hrs/month saved",
    avatar: "AI",
    rating: 5
  }
];

const caseStudyMetrics = [
  {
    icon: TrendingUp,
    metric: "42 hrs/mo",
    description: "Reporting time saved",
    detail: "With Checklists + One‑Click Reporting"
  },
  {
    icon: Clock,
    metric: "< 20 mins",
    description: "Avg investigation time",
    detail: "Fraud cases resolved faster"
  },
  {
    icon: Shield,
    metric: "99.1%",
    description: "Detection accuracy",
    detail: "Risk scoring + anomaly models"
  },
  {
    icon: Star,
    metric: "$12.5k/Q",
    description: "Spend savings",
    detail: "Expense Optimization benchmarks"
  }
];

const clientLogos = [
  { name: "HDFC Securities", logo: "HDFC" },
  { name: "ICICI Bank", logo: "ICICI" },
  { name: "Kotak Securities", logo: "KOTAK" },
  { name: "Axis Bank", logo: "AXIS" },
  { name: "SBI Caps", logo: "SBI" },
  { name: "Tata Capital", logo: "TATA" },
  { name: "Zerodha", logo: "ZERODHA" },
  { name: "Paytm", logo: "PAYTM" }
];

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement[]>([]);
  const metricsRef = useRef<HTMLDivElement[]>([]);
  const logosRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const testimonials = testimonialsRef.current.filter(Boolean);
    const metrics = metricsRef.current.filter(Boolean);
    const logos = logosRef.current.filter(Boolean);

    // Testimonials animation
    gsap.fromTo(testimonials,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: testimonials[0],
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Metrics animation
    gsap.fromTo(metrics,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: metrics[0],
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Logos animation
    gsap.fromTo(logos,
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: logos[0],
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Hover effects for testimonials
    testimonials.forEach((testimonial) => {
      const handleMouseEnter = () => {
        gsap.to(testimonial, {
          y: -5,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(testimonial, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      testimonial.addEventListener('mouseenter', handleMouseEnter);
      testimonial.addEventListener('mouseleave', handleMouseLeave);
    });

  }, []);

  return (
    <div ref={sectionRef} className="space-y-16">
      {/* Case Study Metrics */}
      <div>
        <h3 className="text-xl font-semibold mb-8 text-center">Proven Results</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {caseStudyMetrics.map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) metricsRef.current[index] = el;
              }}
              className="text-center p-6 rounded-lg border border-border bg-background/40 hover:bg-[var(--accent-green)]/5 transition-colors"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-green)]/10 text-[var(--accent-green)] mb-4">
                <item.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-[var(--accent-green)] mb-2">
                {item.metric}
              </div>
              <div className="font-medium text-foreground mb-1">
                {item.description}
              </div>
              <div className="text-xs text-foreground/60">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div>
        <h3 className="text-xl font-semibold mb-8 text-center">What Our Clients Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) testimonialsRef.current[index] = el;
              }}
              className="relative p-6 rounded-lg border border-border bg-background/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute top-4 right-4">
                <Quote className="h-8 w-8 text-[var(--accent-green)]/20" />
              </div>
              
              <div className="mb-4">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[var(--accent-green)] text-[var(--accent-green)]" />
                  ))}
                </div>
                <blockquote className="text-foreground/90 leading-relaxed mb-4">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[var(--accent-green)]/10 flex items-center justify-center text-[var(--accent-green)] font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.author}</div>
                    <div className="text-xs text-foreground/70">{testimonial.role}</div>
                    <div className="text-xs text-foreground/60">{testimonial.company}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-[var(--accent-green)]">
                    {testimonial.metric}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Logos */}
      <div>
        <h3 className="text-xl font-semibold mb-8 text-center">Trusted by Leading Firms</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {clientLogos.map((client, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) logosRef.current[index] = el;
              }}
              className="flex items-center justify-center p-4 rounded-lg border border-border bg-background/20 hover:bg-background/40 transition-colors group"
              title={client.name}
            >
              <div className="h-8 w-12 flex items-center justify-center text-xs font-bold text-foreground/60 group-hover:text-foreground/80 transition-colors">
                {client.logo}
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-foreground/60 mt-6">Join 500+ Indian financial firms using RegTech across Wealth, Banking, Compliance, Insurance & SME Finance</p>
      </div>

      {/* Outcomes by Module (aligned with Solutions/Features/Pricing) */}
      <div>
        <h3 className="text-xl font-semibold mb-8 text-center">Outcomes by Module</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[ 
            { title: "Compliance Suite", points: ["42 hrs/mo reporting time saved","Drift & checklist automation"] },
            { title: "Fraud Detection (Banking)", points: ["₹26.4 Cr high‑risk blocked","< 20 mins avg investigation"] },
            { title: "Expense Optimization (Wealth)", points: ["₹10.5 L/Q spend saved","Accurate allocation & chargeback"] },
            { title: "Insurance & SME", points: ["Instant parametric payouts","Alt credit scoring wins"] },
          ].map(({title, points}) => (
            <div key={title} className="rounded-lg border border-border bg-background/40 p-4">
              <div className="font-medium mb-2">{title}</div>
              <ul className="text-sm text-foreground/80 space-y-1">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-[var(--accent-green)]/5 rounded-xl p-8 border border-[var(--accent-green)]/20">
        <h3 className="text-xl font-semibold mb-3">Ready to Transform Your Compliance?</h3>
        <p className="text-foreground/80 mb-6 max-w-2xl mx-auto">
          Join hundreds of firms who've already reduced costs and improved efficiency with our AI-driven RegTech platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="/demo" className="px-6 py-3 bg-[var(--accent-green)] text-black font-medium rounded-lg hover:brightness-110 transition-all">
            Start Free Trial
          </a>
          <a href="/schedule-demo" className="px-6 py-3 border border-border rounded-lg hover:bg-background/40 transition-colors">
            Schedule Demo
          </a>
        </div>
      </div>
    </div>
  );
}
