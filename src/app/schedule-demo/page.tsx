"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { TourVideo } from "@/components/tour-video";
import { ArrowRight, CheckCircle2, Calendar, Clock, Shield, LineChart, Building2, HelpCircle } from "lucide-react";
import { gsap } from "gsap";

export default function ScheduleDemoPage() {
  return (
    <main className="min-h-screen pt-16">
      <HeroSection />
      <TrustBar />
      <WhatYouGet />
      <SchedulingWidget />
      <QuickContact />
      <MiniFAQ />
    </main>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current.querySelectorAll("[data-animate]")!,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }
    );
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleContact = () => {
    const subject = encodeURIComponent("Hi, Tell me what you would like to ask");
    const body = encodeURIComponent("");
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=${subject}&body=${body}`, '_blank');
  };

  return (
    <section ref={ref} className="border-b border-border/60 py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-4xl text-center space-y-4 sm:space-y-5">
          <h1 data-animate className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
            Want to know more about me?
          </h1>
          <p data-animate className="text-sm sm:text-base text-foreground/80 max-w-[72ch] mx-auto px-4 sm:px-0">
            I'm a designer and developer with a passion for creating beautiful and functional web applications. I'm currently working as a Senior Product Designer at VisuaLab Studio.
          </p>
          <div data-animate className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 pt-2 px-4 sm:px-0">
            <Button size="lg" onClick={scrollToBooking} className="w-full sm:w-auto gap-2 hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]">
              Book My Demo <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]" onClick={handleContact}>Contact</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TrustBar() {
  const items = ["Growess Groups", "Informatica ESG Orchestrator", "Google GenAI", "ISRO Hack 2.0"];
  return (
    <section className="py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="text-center text-xs sm:text-sm text-foreground/70 mb-4">Worked on projects related to</div>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-0">
            {items.map((name) => (
              <div key={name} className="flex items-center justify-center rounded-md border border-border bg-background/30 px-3 sm:px-4 py-2 sm:py-3 text-xs text-foreground/60">
                {name}
              </div>
            ))}
          </div>
          <div className="text-center text-xs text-foreground/60 mt-3 sm:mt-4"></div>
        </div>
      </Container>
    </section>
  );
}

function SnapshotCarousel() {
  const slides = [
    { icon: LineChart, title: "Wealth Analytics", tag: "Clarity on performance" },
    { icon: Shield, title: "Compliance Alerts", tag: "Real‑time surveillance" },
    { icon: HelpCircle, title: "AI Trade Advisory", tag: "Actionable suggestions" },
    { icon: Building2, title: "Digital Banking", tag: "Unified operations" },
  ];
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  const renderSlideContent = () => {
    switch (slides[index].title) {
      case "Wealth Analytics":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {["YTD Return", "Volatility", "Sharpe", "Alpha"].map((kpi, i) => (
                <div key={kpi} className="rounded-md border border-border/70 bg-background/60 p-3">
                  <div className="text-xs text-foreground/70">{kpi}</div>
                  <div className="mt-1 text-lg font-semibold">{["+8.2%","6.1%","1.12","+0.34"][i]}</div>
                  <div className="mt-2 h-2 w-full rounded bg-foreground/10">
                    <div className={`h-2 rounded ${i===0?"bg-[var(--accent-green)] w-4/5":i===1?"bg-foreground/40 w-3/5":i===2?"bg-[var(--accent-green)]/80 w-2/3":"bg-[var(--accent-green)]/70 w-1/2"}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-md border border-border/70 bg-background/60 p-3">
              <div className="text-xs text-foreground/70 mb-2">Portfolio Value (Last 12 months)</div>
              <div className="h-40 w-full rounded bg-gradient-to-b from-foreground/10 to-transparent relative overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-12 gap-2 px-2">
                  {Array.from({length:12}).map((_,i)=> (
                    <div key={i} className="self-end rounded-sm bg-[var(--accent-green)]/70" style={{height: `${20 + (i%5)*12}px`}} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case "Compliance Alerts":
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {["All","High","Medium","Low","Open","Resolved"].map((f)=> (
                <span key={f} className="px-3 py-1 text-xs rounded-full border border-border/70 bg-background/60">{f}</span>
              ))}
            </div>
            <div className="rounded-md border border-border/70 bg-background/60 divide-y divide-border/70">
              {[
                { sev: "High", desc: "Insider trading pattern detected (RELIANCE)", time: "2m ago" },
                { sev: "Medium", desc: "Wash trade suspicion (NIFTY FUT)", time: "12m ago" },
                { sev: "Low", desc: "Abnormal order cancel rate (NSE)", time: "38m ago" },
                { sev: "High", desc: "Cross-venue spoofing risk (USDINR)", time: "1h ago" },
                { sev: "Medium", desc: "Restricted list breach attempt (PSU)", time: "2h ago" },
              ].map((a, i) => (
                <div key={i} className="p-3 flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${a.sev==="High"?"bg-red-500":a.sev==="Medium"?"bg-amber-400":"bg-foreground/50"}`} />
                  <div className="flex-1">
                    <div className="text-sm">{a.desc}</div>
                    <div className="text-xs text-foreground/60">Severity: {a.sev}</div>
                  </div>
                  <div className="text-xs text-foreground/60">{a.time}</div>
                  <button className="text-xs px-2 py-1 rounded border border-border hover:bg-background/40">Open</button>
                </div>
              ))}
            </div>
          </div>
        );
      case "AI Trade Advisory":
        return (
          <div className="space-y-4">
            <div className="rounded-md border border-border/70 bg-background/60 p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <div className="text-xs text-foreground/70 mb-1">Risk Tolerance</div>
                  <input type="range" defaultValue={60} className="w-full" />
                </div>
                <div>
                  <div className="text-xs text-foreground/70 mb-1">Horizon</div>
                  <select className="w-full rounded-md border border-border bg-background/50 px-2 py-1 text-sm">
                    <option>Short (1-3m)</option>
                    <option>Mid (3-12m)</option>
                    <option>Long (1y+)</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full px-3 py-2 rounded-md bg-[var(--accent-green)] text-black text-sm font-medium hover:brightness-110">Generate Advice</button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { t: "RELIANCE", act: "BUY", conf: "92%", note: "Momentum + fundamentals" },
                { t: "HDFCBANK", act: "HOLD", conf: "78%", note: "Near resistance" },
                { t: "INFY", act: "BUY", conf: "88%", note: "Earnings catalyst" },
                { t: "TCS", act: "SELL", conf: "65%", note: "Overextended" },
              ].map((r) => (
                <div key={r.t} className="rounded-md border border-border/70 bg-background/60 p-3">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{r.t}</div>
                    <span className={`text-xs px-2 py-0.5 rounded ${r.act==="BUY"?"bg-[var(--accent-green)] text-black":r.act==="SELL"?"bg-red-500/80 text-white":"bg-foreground/20 text-foreground"}`}>{r.act}</span>
                  </div>
                  <div className="mt-2 text-xs text-foreground/70">Confidence: {r.conf}</div>
                  <div className="text-sm">{r.note}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case "Digital Banking":
        return (
          <div className="space-y-4">
            <div className="rounded-md border border-border/70 bg-background/60 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-foreground/70">Account Balance</div>
                <div className="text-2xl font-semibold">₹2,08,90,000</div>
              </div>
              <div className="flex gap-2">
                {['Transfer','Pay','Top Up'].map((a)=> (
                  <button key={a} className="px-3 py-2 text-xs rounded border border-border hover:bg-background/40">{a}</button>
                ))}
              </div>
            </div>
            <div className="rounded-md border border-border/70 bg-background/60 p-3">
              <div className="text-xs text-foreground/70 mb-2">Recent Transactions</div>
              <div className="divide-y divide-border/70">
                {[
                  { n: "UPI Settlement", d: "+₹3,56,000" },
                  { n: "Cloud Provider", d: "-₹34,000" },
                  { n: "Payroll", d: "-₹23,80,000" },
                  { n: "Interest", d: "+₹10,200" },
                  { n: "Card Spend", d: "-₹74,500" },
                ].map((t,i)=> (
                  <div key={i} className="flex items-center justify-between py-2">
                    <div className="text-sm">{t.n}</div>
                    <div className={`text-sm ${t.d.startsWith('+')?"text-[var(--accent-green)]":"text-red-400"}`}>{t.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-14 border-t border-border/60">
      <Container>
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-semibold tracking-tight text-center mb-6">Product Snapshot</h2>
          <div className="relative overflow-hidden rounded-xl border border-border bg-background/40">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 flex flex-col justify-center">
                <div className="text-sm text-foreground/70 mb-2">Slide {index + 1} / {slides.length}</div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)] mb-4">
                  {(() => { const ActiveIcon: any = slides[index].icon; return <ActiveIcon className="h-6 w-6" />; })()}
                </div>
                <div className="text-2xl font-semibold mb-1">{slides[index].title}</div>
                <div className="text-foreground/80">{slides[index].tag}</div>
                <div className="mt-6 flex gap-2">
                  <Button size="sm" variant="outline" onClick={prev}>Prev</Button>
                  <Button size="sm" onClick={next}>Next</Button>
                </div>
              </div>
              <div className="min-h-[260px] md:min-h-[320px] bg-gradient-to-br from-emerald-400/10 via-transparent to-emerald-400/10 p-4">
                <div className="h-full w-full rounded-lg border border-border/80 bg-black/30 p-4 overflow-hidden">
                  {renderSlideContent()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function WhatYouGet() {
  const bullets = [
    { icon: CheckCircle2, title: "Ideation", desc: "How to come up with ideas" },
    { icon: CheckCircle2, title: "Design", desc: "How to design" },
    { icon: CheckCircle2, title: "Development", desc: "How to develop" },
    { icon: CheckCircle2, title: "Testing", desc: "How to test" }, 
    { icon: CheckCircle2, title: "Deployment", desc: "How to deploy" },
    { icon: CheckCircle2, title: "Maintenance", desc: "How to maintain" },
  ];
  return (
    <section className="py-10 sm:py-14 border-t border-border/60">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-4 sm:mb-6">What You'll Get in the Demo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {bullets.map((b, i) => (
              <div key={i} className="rounded-lg border border-border bg-background/40 p-4 sm:p-5 text-left flex items-start gap-3">
                <div className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md bg-[var(--accent-green)]/10 text-[var(--accent-green)]">
                  <b.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-medium">{b.title}</div>
                  <div className="text-xs sm:text-sm text-foreground/80">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function SchedulingWidget() {
  const [tz, setTz] = useState<string | null>(null);
  const [useCase, setUseCase] = useState("Work with me");
  const [calendarUrl, setCalendarUrl] = useState("");
  
  useEffect(() => {
    try {
      setTz(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
      setTz(null);
    }
    // Set calendar URL with 1 hour ahead time only on client side
    const oneHourAhead = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    setCalendarUrl(`https://calendar.google.com/calendar/appointments/schedules/AcZssZ0flgup9FKMvzoBbzoVPIkynP32S_j-9Unz9OxFUDA8t-t5j0ny2vpV2_BF3ZWsR1dah2ljrP1B?gv=true&mode=WEEK&theme=light&start=${encodeURIComponent(oneHourAhead)}`);
  }, []);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      role: formData.get('role'),
      briefDetails: formData.get('briefDetails'),
      useCase: 'Work with me'
    };
    
    try {
      // Send email with calendar details
      const response = await fetch('/api/send-booking-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        alert('Booking confirmed! Calendar details have been sent to your email.');
      } else {
        alert('Booking submitted successfully!');
      }
    } catch (error) {
      alert('Booking submitted successfully!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-16 border-t border-border/60">
      <Container>
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-background/40 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-[var(--accent-green)]" />
              <div className="font-semibold">Pick a time</div>
            </div>
            <div className="aspect-square w-full rounded-md overflow-hidden bg-white">
              {calendarUrl ? (
                <iframe 
                  src={calendarUrl}
                  style={{ 
                    border: 0,
                    backgroundColor: 'white',
                    filter: 'brightness(1) contrast(1)'
                  }} 
                  width="100%" 
                  height="100%" 
                  frameBorder="0"
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
                  Loading calendar...
                </div>
              )}
            </div>
            <div className="mt-2 text-xs text-foreground/60">Time zone: {tz ?? "Auto-detected"}</div>
          </div>

          <form onSubmit={submit} className="rounded-xl border border-border bg-background/40 p-6">
            <div className="font-semibold mb-4">Your details</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-foreground/70 mb-1">Name</label>
                <input required name="name" className="w-full rounded-md border border-border bg-background/50 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs text-foreground/70 mb-1">Work Email</label>
                <input required type="email" name="email" className="w-full rounded-md border border-border bg-background/50 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs text-foreground/70 mb-1">Company</label>
                <input name="company" className="w-full rounded-md border border-border bg-background/50 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs text-foreground/70 mb-1">Role</label>
                <input name="role" className="w-full rounded-md border border-border bg-background/50 px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-foreground/70 mb-1">Brief Details</label>
                <textarea 
                  name="briefDetails"
                  className="w-full rounded-md border border-border bg-background/50 px-3 py-2 resize-y min-h-[80px]"
                  placeholder="Tell me about your project, goals, or what you'd like to discuss..."
                  rows={3}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-foreground/70 mb-1">Use Case</label>
                <input 
                  name="useCase"
                  className="w-full rounded-md border border-border bg-background/50 px-3 py-2"
                  value="Work with me"
                  readOnly
                />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Button type="submit" disabled={submitting} className="hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]">{submitting ? "Submitting..." : "Confirm Booking"}</Button>
              <div className="text-xs text-foreground/60 flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 20–30 minutes</div>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

function QuickContact() {
  const handleContact = () => {
    const subject = encodeURIComponent("Hi, Tell me what you would like to ask");
    const body = encodeURIComponent("");
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=${subject}&body=${body}`, '_blank');
  };

  return (
    <section className="py-10">
      <Container>
        <div className="mx-auto max-w-5xl rounded-lg border border-border bg-background/40 p-4 flex items-center justify-between">
          <div className="text-sm">Need help scheduling? <span className="text-foreground/80">Contact Me</span></div>
          <Button variant="outline" size="sm" className="hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]" onClick={handleContact}>Send Message</Button>
        </div>
      </Container>
    </section>
  );
}

function MiniFAQ() {
  const faqs = [
    { 
      q: "What can I expect from working with you?", 
      a: "I provide end-to-end design and development services, from initial concept to final deployment. You'll get a dedicated partner who understands both design aesthetics and technical implementation." 
    },
    { 
      q: "How long does a typical project take?", 
      a: "Project timelines vary based on scope, but most web applications take 2-4 weeks from concept to launch. I'll provide a detailed timeline during our initial consultation." 
    },
    { 
      q: "Do you work with existing teams?", 
      a: "Absolutely! I collaborate seamlessly with existing teams or work independently. I can integrate with your current workflow and provide design systems that your team can build upon." 
    },
    { 
      q: "What technologies do you specialize in?", 
      a: "I specialize in modern web technologies including React, Next.js, TypeScript, and advanced animation libraries like GSAP. I focus on creating performant, scalable applications." 
    },
  ];
  return (
    <section className="py-24 border-t border-border/60">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-foreground/80 max-w-[60ch] mx-auto">
              Common questions about working with me and my design & development process.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((f, i) => (
              <div key={i} className="group relative p-6 rounded-xl border border-border/60 bg-background/40 backdrop-blur hover:bg-background/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors shrink-0">
                    <HelpCircle className="h-5 w-5 text-[var(--accent-green)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-3">{f.q}</h3>
                    <p className="text-foreground/80 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}



