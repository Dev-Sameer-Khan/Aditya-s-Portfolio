"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { AutoGradientBackground } from "@/components/auto-gradient-background";
import { gsap } from "gsap";
import { Mail, Github, Linkedin, Twitter, Instagram, ExternalLink } from "lucide-react";

export default function LetsConnectPage() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current.querySelectorAll("[data-animate]"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/adi0900",
      description: "@adi0900",
      color: "text-gray-400"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/adityak777/",
      description: "Aditya",
      color: "text-blue-400"
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: "https://x.com/Motion_Viz",
      description: "@Motion_Viz",
      color: "text-sky-400"
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/aditya_09_28/",
      description: "@aditya_09_28",
      color: "text-pink-400"
    }
  ];

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Auto-moving gradient background */}
      <AutoGradientBackground />
      
      <div className="relative z-10 min-h-screen grid place-items-center pt-24 pb-16 px-4 sm:px-0">
        <Container>
          <div className="mx-auto w-full max-w-2xl">
            <div ref={cardRef} className="text-center space-y-6 sm:space-y-8">
              
              {/* Header Section */}
              <div className="space-y-3 sm:space-y-4">
                <div data-animate className="inline-flex items-center gap-2 relative">
                  <span className="inline-flex h-8 w-4 items-center justify-center" aria-hidden>
                    <span className="brand-dot absolute inset-0" style={{ ['--brand-blink' as any]: `2.5s` }} />
                  </span>
                </div>
                
                <h1 data-animate className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[0.95]">
                  
                  LET'S <span className="font-serif italic saber-text" style={{ ['--saber-duration' as any]: `6s` }}>CONNECT</span>
                </h1>
                
                <p data-animate className="text-base sm:text-lg text-foreground/80 max-w-[60ch] mx-auto">
                  I'm always excited to connect with like-minded individuals, collaborate on projects, 
                  or simply have a great conversation about design and technology.
                </p>
              </div>

              {/* Personal Info Card */}
              <div data-animate className="rounded-xl border border-border bg-background/40 backdrop-blur p-4 sm:p-6 text-left">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-[var(--accent-green)]/20 to-[var(--accent-green)]/5 flex items-center justify-center">
                      <span className="text-lg sm:text-xl font-semibold">A</span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-semibold">Aditya</h2>
                      <p className="text-sm text-foreground/70">Designer & Developer</p>
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-foreground/80">
                    Founder & Product Designer at VisuaLab Studio, passionate about creating beautiful and functional web applications. 
                    I love turning ideas into reality through thoughtful design and clean code.
                  </p>
                </div>
              </div>

              {/* Social Links Grid */}
              <div data-animate className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={social.name}
                    variant="outline"
                    className="h-auto p-3 sm:p-4 justify-start gap-3 sm:gap-4 hover:bg-background/60 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] hover:brightness-110"
                    onClick={() => handleSocialClick(social.href)}
                  >
                    <div className={`p-2 rounded-md bg-background/50 ${social.color}`}>
                      <social.icon className="h-5 w-5" />
                    </div>
                    <div className="text-left min-w-0">
                      <div className="text-sm sm:text-base font-medium">{social.name}</div>
                      <div className="text-sm text-foreground/70">{social.description}</div>
                    </div>
                    <ExternalLink className="h-4 w-4 ml-auto opacity-50" />
                  </Button>
                ))}
              </div>

              {/* Call to Action */}
              <div data-animate className="space-y-3 sm:space-y-4">
                <div className="rounded-lg border border-border/60 bg-background/30 p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-foreground/80">
                    💡 <strong>Quick Connect:</strong> Click on Send E-Mail to send a message directly, 
                    or reach out through any of the social platforms!
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto gap-2 hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]"
                    onClick={() => handleSocialClick("https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=Hi, Tell me what you would like to ask&body=")}
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full sm:w-auto hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]"
                    onClick={() => handleSocialClick("https://www.visualab.studio/")}
                  >
                    Visit Studio
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}