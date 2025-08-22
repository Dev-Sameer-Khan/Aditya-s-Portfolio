"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/container";
import { AutoGradientBackground } from "@/components/auto-gradient-background";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Code, Palette, Users, Star, Trophy, Target, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate sections on scroll
    const sections = containerRef.current.querySelectorAll('.flow-section');
    sections.forEach((section, index) => {
      gsap.fromTo(section, 
        { y: 50, opacity: 0 },
        {
          y: 0, 
          opacity: 1, 
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Animate path drawing
    if (pathRef.current) {
      const pathLength = pathRef.current.getTotalLength();
      pathRef.current.style.strokeDasharray = `${pathLength}`;
      pathRef.current.style.strokeDashoffset = `${pathLength}`;
      
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1
        }
      });
    }

    // Animate dots
    dotsRef.current.forEach((dot, index) => {
      if (dot) {
        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: index * 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: dot,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

  }, []);

  const roles = [
    {
      title: "UI/UX Designer",
      description: "Crafting intuitive and beautiful user experiences that bridge the gap between functionality and aesthetics.",
      icon: Palette,
      color: "from-purple-500/20 to-pink-500/20",
      dotColor: "#FFFFFF"
    },
    {
      title: "Frontend Developer",
      description: "Building responsive, performant web applications using modern technologies and best practices.",
      icon: Code,
      color: "from-blue-500/20 to-cyan-500/20",
      dotColor: "#FFFFFF"
    },
    {
      title: "Founder & Product Designer",
      description: "Leading VisuaLab Studio and turning innovative ideas into market-ready digital products.",
      icon: Users,
      color: "from-green-500/20 to-emerald-500/20",
      dotColor: "#FFFFFF"
    }
  ];

  const achievements = [
    {
      title: "VisuaLab Studio",
      description: "Founded and leading a design studio focused on creating exceptional digital experiences.",
      icon: Trophy,
      year: "2025"
    },
    {
      title: "Hackathons",
      description: "Successfully Won 3 Hackathons. Google Gen AI Hackathon, Informatica AgenticAI, and ISRO Hackathon Top 140.",
      icon: Target,
      year: "2024-Ongoing"
    },
    {
      title: "Design Awards",
      description: "Recognition for innovative design solutions and user experience excellence.",
      icon: Award,
      year: "2025"
    },
    {
      title: "Community Impact",
      description: "Mentoring aspiring designers and contributing to open-source design systems.",
      icon: Heart,
      year: "Ongoing"
    }
  ];

  return (
    <main className="relative overflow-hidden">
      <AutoGradientBackground />
      
      <div ref={containerRef} className="relative z-10 pt-20 sm:pt-24">
        {/* Hero Section with Main Image */}
        <section className="flow-section min-h-screen flex items-center py-4 sm:py-8">
          <Container className="relative flex min-h-screen flex-col overflow-hidden items-center justify-center text-center py-4 sm:py-8">
            
            {/* Supportive left-side geometric shapes */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 bottom-12 z-0 hidden sm:flex flex-col gap-6"
            >
              <div className="size-9 border border-foreground/20 rounded-sm rotate-45 opacity-50" />
              <div className="size-6 border border-foreground/20 rounded-sm rotate-45 opacity-40 translate-x-6" />
              <div className="size-12 border border-foreground/15 rounded-sm rotate-45 opacity-30 -translate-x-2" />
            </div>

            {/* Centered hero content with profile image */}
            <div className="flex flex-col items-center w-full space-y-6 sm:space-y-8">
              {/* Profile Image (compact) */}
              <div className="w-full flex justify-center">
                <div className="relative">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden border border-border/60 bg-gradient-to-br from-[var(--accent-green)]/10 to-transparent backdrop-blur shadow-lg">
                      {/* Main Profile Image */}
                      <img
                        className="w-full h-full object-cover"
                        src="/images/aditya-profile.jpg"
                        alt="Aditya - Designer & Developer"
                      />
                    </div>
                    
                    {/* Floating elements - smaller */}
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[var(--accent-green)]/20 animate-pulse" />
                    <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-500/10 animate-pulse" style={{animationDelay: '1s'}} />
                  </div>
                </div>
              
                
                
                <h1 className="max-w-[22ch] font-bold tracking-tight text-balance leading-[0.95] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl px-4 sm:px-0">
                  CREATING <span className="font-serif italic saber-text" style={{ ['--saber-duration' as any]: `6s` }}>DIGITAL</span> EXPERIENCES
                </h1>
                
                <p className="max-w-[68ch] text-sm sm:text-base text-foreground/80 px-4 sm:px-0">
                  I'm Aditya, a passionate designer and developer who transforms ideas into beautiful, 
                  functional digital experiences. Currently leading VisuaLab Studio and crafting solutions 
                  that make a difference.
                </p>
                
                {/* Stats badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-0">
                  <div className="px-3 sm:px-4 py-1 sm:py-2 rounded-full border border-border/60 bg-background/40 text-xs sm:text-sm flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    2+ Years Experience
                  </div>
                  <div className="px-3 sm:px-4 py-1 sm:py-2 rounded-full border border-border/60 bg-background/40 text-xs sm:text-sm flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    5+ Projects Delivered
                  </div>
                </div>
              
            </div>
          </Container>
        </section>

        {/* Flow Path SVG */}
        <div className="absolute left-1/2 top-[60vh] w-1 sm:w-2 h-[200vh] -translate-x-1/2 pointer-events-none hidden sm:block">
          <svg className="w-full h-full" viewBox="0 0 20 2000">
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
              </linearGradient>
              <filter id="pathGlow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path
              ref={pathRef}
              d="M10 0 Q15 200 10 400 Q5 600 10 800 Q15 1000 10 1200 Q5 1400 10 1600 Q15 1800 10 2000"
              stroke="url(#pathGradient)"
              strokeWidth="2"
              fill="none"
              className="drop-shadow-lg"
            />
          </svg>
        </div>

        {/* Roles Section */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">My Roles</h2>
              <p className="text-sm sm:text-base text-foreground/80 max-w-[60ch] mx-auto">
                I wear multiple hats, each bringing unique value to every project I work on.
              </p>
            </div>
            
            <div className="space-y-16 sm:space-y-20 lg:space-y-24">
              {roles.map((role, index) => (
                <div key={role.title} className={`flow-section relative ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex items-center gap-8 sm:gap-10 lg:gap-12`}>
                  {/* Animated Dot */}
                  <div className="absolute left-1/2 top-8 w-6 h-6 -translate-x-1/2 pointer-events-none lg:hidden">
                    <svg className="w-full h-full">
                      <circle
                        ref={(el) => {
                          dotsRef.current[index] = el;
                        }}
                        cx="12"
                        cy="12"
                        r="8"
                        fill={role.dotColor}
                        className="drop-shadow-lg"
                      />
                    </svg>
                  </div>
                  
                  <div className="flex-1">
                    <div className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${role.color} border border-border/60 backdrop-blur`}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`p-3 rounded-xl bg-background/50`}>
                          <role.icon className="h-8 w-8" style={{color: role.dotColor}} />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold">{role.title}</h3>
                      </div>
                      <p className="text-foreground/80 text-base sm:text-lg leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Desktop Dot */}
                  <div className="hidden lg:block w-6 h-6">
                    <svg className="w-full h-full">
                      <circle
                        ref={(el) => { dotsRef.current[index + 10] = el }}
                        cx="12"
                        cy="12"
                        r="8"
                        fill={role.dotColor}
                        className="drop-shadow-lg"
                      />
                    </svg>
                  </div>
                  
                  <div className="flex-1 lg:w-1/2" />
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Achievements Section */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Achievements</h2>
              <p className="text-sm sm:text-base text-foreground/80 max-w-[60ch] mx-auto">
                Milestones and accomplishments that define my journey in design and development.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {achievements.map((achievement, index) => (
                <div key={achievement.title} className="flow-section group">
                  <div className="relative p-4 sm:p-6 rounded-xl border border-border/60 bg-background/40 backdrop-blur hover:bg-background/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors">
                        <achievement.icon className="h-6 w-6 text-[var(--accent-green)]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg sm:text-xl font-semibold">{achievement.title}</h3>
                          <span className="text-sm text-foreground/60 px-2 py-1 rounded-full bg-background/50">
                            {achievement.year}
                          </span>
                        </div>
                        <p className="text-foreground/80">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Contact Section */}
        <section className="flow-section py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="text-center">
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-6 sm:p-8 lg:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">Let's Create Something Amazing</h2>
                <p className="text-sm sm:text-base text-foreground/80 mb-6 sm:mb-8 max-w-[60ch] mx-auto">
                  Ready to bring your ideas to life? I'd love to hear about your project and explore how we can work together.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <button 
                    onClick={() => window.open("https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=Hi, Tell me what you would like to ask&body=", '_blank')}
                    className="w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 bg-[var(--accent-green)] text-black font-medium rounded-lg hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]">
                    Get In Touch
                  </button>
                  <button 
                    onClick={() => window.open("https://www.visualab.studio/", '_blank')}
                    className="w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 border border-border/60 rounded-lg hover:bg-background/60 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] hover:brightness-110">
                    View Studio
                  </button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </main>
  );
}