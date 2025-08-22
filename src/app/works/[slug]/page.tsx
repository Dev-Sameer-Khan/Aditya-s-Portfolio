"use client";

import { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/container";
import { AutoGradientBackground } from "@/components/auto-gradient-background";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ExternalLink, Github, Calendar, Tag, Users, Lightbulb, Palette, Code, Smartphone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Project data - in a real app, this would come from a CMS or API
const projectData: Record<string, any> = {
  "aurora-vision": {
    title: "Aurora Vision",
    category: "UI/UX Design",
    year: "2024",
    description: "A comprehensive design system and web application for a modern data analytics platform.",
    heroImage: "https://images.unsplash.com/photo-1510987836583-e3fb9586c7b3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    challenge: "Create an intuitive dashboard that makes complex data visualization accessible to non-technical users while maintaining the depth needed for data scientists.",
    solution: "Designed a progressive disclosure interface with smart defaults, contextual help, and customizable views that adapt to user expertise levels.",
    technologies: ["Figma", "Prototyping", "Design System", "User Research"],
    team: ["UI/UX Designer", "Product Manager", "Frontend Developer"],
    duration: "3 months",
    client: "Aurora Analytics Inc.",
    results: [
      "40% increase in user engagement",
      "60% reduction in support tickets",
      "95% user satisfaction score"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1415&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1472&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1476&auto=format&fit=crop"
    ],
    process: [
      {
        title: "Research & Discovery",
        description: "Conducted user interviews and competitive analysis to understand pain points.",
        icon: Lightbulb
      },
      {
        title: "Design & Prototyping",
        description: "Created wireframes, mockups, and interactive prototypes for testing.",
        icon: Palette
      },
      {
        title: "Development & Testing",
        description: "Collaborated with developers and conducted usability testing.",
        icon: Code
      }
    ]
  },
  "nebula-studio": {
    title: "Nebula Studio",
    category: "Web Development",
    year: "2024",
    description: "A modern portfolio website for a creative agency with advanced animations and interactions.",
    heroImage: "https://images.unsplash.com/photo-1518343265568-51eec52d40da?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    challenge: "Build a high-performance website that showcases creative work while maintaining fast load times and smooth animations across all devices.",
    solution: "Implemented a modern tech stack with optimized images, progressive loading, and hardware-accelerated animations using GSAP and Three.js.",
    technologies: ["Next.js", "TypeScript", "GSAP", "Three.js", "Tailwind CSS"],
    team: ["Frontend Developer", "3D Artist", "UI Designer"],
    duration: "2 months",
    client: "Nebula Creative Agency",
    results: [
      "98 Performance Score",
      "2.1s average load time",
      "50% increase in client inquiries"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=1469&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1364&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1470&auto=format&fit=crop"
    ],
    process: [
      {
        title: "Technical Planning",
        description: "Architected the application structure and performance optimization strategy.",
        icon: Lightbulb
      },
      {
        title: "Development",
        description: "Built responsive components with advanced animations and interactions.",
        icon: Code
      },
      {
        title: "Optimization",
        description: "Implemented performance optimizations and cross-browser testing.",
        icon: Smartphone
      }
    ]
  },
  "eclipse-design": {
    title: "Eclipse Design",
    category: "Brand Identity",
    year: "2023",
    description: "Complete brand identity and visual system for a sustainable technology company.",
    heroImage: "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    challenge: "Create a brand identity that communicates innovation and sustainability while appealing to both B2B and B2C audiences.",
    solution: "Developed a flexible brand system with organic shapes and a sustainable color palette that scales across all touchpoints.",
    technologies: ["Adobe Creative Suite", "Brand Guidelines", "Logo Design", "Typography"],
    team: ["Brand Designer", "Copywriter", "Marketing Manager"],
    duration: "4 months",
    client: "Eclipse Technologies",
    results: [
      "Brand recognition increased 85%",
      "Consistent brand application",
      "Award-winning logo design"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1439&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop"
    ],
    process: [
      {
        title: "Brand Strategy",
        description: "Defined brand positioning, values, and target audience insights.",
        icon: Lightbulb
      },
      {
        title: "Visual Identity",
        description: "Created logo, color palette, typography, and brand guidelines.",
        icon: Palette
      },
      {
        title: "Brand Application",
        description: "Applied the brand across all touchpoints and marketing materials.",
        icon: Code
      }
    ]
  },
  "zenith-labs": {
    title: "Zenith Labs",
    category: "Mobile App",
    year: "2023",
    description: "Mobile application for health tracking with AI-powered insights and personalized recommendations.",
    heroImage: "https://images.unsplash.com/photo-1494587351196-bbf5f29cff42?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    challenge: "Design an intuitive mobile experience that encourages daily health tracking while providing meaningful insights.",
    solution: "Created a gamified experience with progressive onboarding, smart notifications, and personalized dashboards.",
    technologies: ["React Native", "AI/ML", "Health APIs", "Push Notifications"],
    team: ["Mobile Developer", "UX Designer", "Data Scientist"],
    duration: "6 months",
    client: "Zenith Health Labs",
    results: [
      "4.8 App Store rating",
      "200k+ active users",
      "75% daily retention rate"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1376&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=1422&auto=format&fit=crop"
    ],
    process: [
      {
        title: "User Research",
        description: "Conducted interviews with health enthusiasts and analyzed user behavior patterns.",
        icon: Lightbulb
      },
      {
        title: "App Design",
        description: "Designed user flows, wireframes, and high-fidelity mobile interfaces.",
        icon: Smartphone
      },
      {
        title: "Development",
        description: "Built the mobile application with AI integration and health data APIs.",
        icon: Code
      }
    ]
  },
  "lumos-creative": {
    title: "Lumos Creative",
    category: "E-commerce",
    year: "2023",
    description: "Modern e-commerce platform with advanced product customization and AR preview features.",
    heroImage: "https://images.unsplash.com/photo-1501471984908-815b996862f4?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    challenge: "Create an engaging e-commerce experience that allows customers to customize and preview products in AR before purchase.",
    solution: "Implemented a progressive web app with real-time 3D customization and AR integration for mobile devices.",
    technologies: ["PWA", "WebGL", "AR.js", "Stripe", "Node.js"],
    team: ["Fullstack Developer", "3D Modeler", "UX Designer"],
    duration: "5 months",
    client: "Lumos Furniture Co.",
    results: [
      "180% increase in conversions",
      "45% reduction in returns",
      "Industry innovation award"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?q=80&w=1470&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1458&auto=format&fit=crop"
    ],
    process: [
      {
        title: "E-commerce Strategy",
        description: "Analyzed user journey and identified opportunities for AR integration.",
        icon: Lightbulb
      },
      {
        title: "3D & AR Development",
        description: "Built product customization tools and AR preview functionality.",
        icon: Code
      },
      {
        title: "Platform Launch",
        description: "Deployed the platform with payment integration and analytics.",
        icon: Smartphone
      }
    ]
  }
};

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const slug = params.slug as string;
  const project = projectData[slug];

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate sections on scroll
    const sections = containerRef.current.querySelectorAll('.project-section');
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { y: 60, opacity: 0 },
        {
          y: 0, 
          opacity: 1, 
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom 15%",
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
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1
        }
      });
    }

  }, []);

  if (!project) {
    return (
      <main className="relative min-h-screen flex items-center justify-center">
        <AutoGradientBackground />
        <div className="relative z-10 text-center">
          <h1 className="text-xl sm:text-2xl font-bold mb-4 px-4">Project not found</h1>
          <button 
            onClick={() => router.push('/works')}
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-[var(--accent-green)] text-black rounded-lg hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] text-sm sm:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Works
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative overflow-hidden">
      <AutoGradientBackground />
      
      <div ref={containerRef} className="relative z-10 pt-20 sm:pt-24">
        {/* Hero Section */}
        <section className="project-section min-h-[70vh] sm:min-h-[80vh] flex items-center py-6 sm:py-8 md:py-12">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6">
                <button 
                  onClick={() => router.push('/works')}
                  className="inline-flex items-center gap-2 text-sm sm:text-base text-foreground/70 hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                  Back to Works
                </button>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-foreground/70">
                    <span className="px-2 sm:px-3 py-1 rounded-full bg-background/60 border border-border/60 text-xs sm:text-sm">
                      {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-balance leading-[0.95]">
                    {project.title}
                  </h1>
                  
                  <p className="text-sm sm:text-base md:text-lg text-foreground/80 max-w-[60ch]">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-2 bg-background/60 border border-border/60 rounded-lg text-xs sm:text-sm">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                      {project.duration}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-2 bg-background/60 border border-border/60 rounded-lg text-xs sm:text-sm">
                      <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                      {project.team.length} Team Members
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border/60 bg-gradient-to-br from-[var(--accent-green)]/10 to-transparent backdrop-blur">
                  <img
                    className="w-full h-full object-cover"
                    src={project.heroImage}
                    alt={project.title}
                  />
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-[var(--accent-green)]/20 animate-pulse" />
                <div className="absolute -bottom-6 -left-6 w-12 h-12 rounded-full bg-blue-500/10 animate-pulse" style={{animationDelay: '1s'}} />
              </div>
            </div>
          </Container>
        </section>

        {/* Flow Path SVG */}
        <div className="absolute left-1/2 top-[60vh] w-2 h-[300vh] -translate-x-1/2 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 20 3000">
            <defs>
              <linearGradient id="projectPathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
            </defs>
            <path
              ref={pathRef}
              d="M10 0 Q15 300 10 600 Q5 900 10 1200 Q15 1500 10 1800 Q5 2100 10 2400 Q15 2700 10 3000"
              stroke="url(#projectPathGradient)"
              strokeWidth="2"
              fill="none"
              className="drop-shadow-lg"
            />
          </svg>
        </div>

        {/* Challenge & Solution */}
        <section className="project-section py-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-8">
                <h2 className="text-2xl font-bold mb-4 text-red-400">Challenge</h2>
                <p className="text-foreground/80 leading-relaxed">{project.challenge}</p>
              </div>
              
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-8">
                <h2 className="text-2xl font-bold mb-4 text-[var(--accent-green)]">Solution</h2>
                <p className="text-foreground/80 leading-relaxed">{project.solution}</p>
              </div>
            </div>
          </Container>
        </section>

        {/* Process */}
        <section className="project-section py-24">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Process</h2>
              <p className="text-foreground/80 max-w-[60ch] mx-auto">
                The step-by-step approach we took to bring this project to life.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {project.process.map((step: any, index: number) => (
                <div key={step.title} className="text-center group">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[var(--accent-green)]/20 to-[var(--accent-green)]/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="h-8 w-8 text-[var(--accent-green)]" />
                    </div>
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 text-sm font-bold text-foreground/40">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-foreground/70">{step.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Gallery */}
        <section className="project-section py-24">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Visual Gallery</h2>
              <p className="text-foreground/80 max-w-[60ch] mx-auto">
                A closer look at the design and development process.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((image: string, index: number) => (
                <div key={index} className="group">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border/60 bg-background/20 group-hover:scale-105 transition-transform duration-300">
                    <img
                      className="w-full h-full object-cover"
                      src={image}
                      alt={`${project.title} gallery ${index + 1}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Tech Stack & Results */}
        <section className="project-section py-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Technologies */}
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Code className="h-6 w-6 text-[var(--accent-green)]" />
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech: string) => (
                    <span key={tech} className="px-4 py-2 rounded-full bg-background/60 border border-border/60 text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Results */}
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Tag className="h-6 w-6 text-[var(--accent-green)]" />
                  Key Results
                </h2>
                <ul className="space-y-3">
                  {project.results.map((result: string, index: number) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-green)]" />
                      <span className="text-foreground/80">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Next Project CTA */}
        <section className="project-section py-24">
          <Container>
            <div className="text-center">
              <div className="rounded-2xl border border-border/60 bg-background/40 backdrop-blur p-12">
                <h2 className="text-3xl font-bold mb-4">Interested in Working Together?</h2>
                <p className="text-foreground/80 mb-8 max-w-[60ch] mx-auto">
                  Let's discuss your next project and create something amazing together.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => window.open("https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=Hi, Tell me what you would like to ask&body=", '_blank')}
                    className="px-8 py-3 bg-[var(--accent-green)] text-black font-medium rounded-lg hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)]"
                  >
                    Start a Project
                  </button>
                  <button 
                    onClick={() => router.push('/works')}
                    className="px-8 py-3 border border-border/60 rounded-lg hover:bg-background/60 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-[0_8px_24px_rgb(87_86_79_/0.35)] hover:brightness-110"
                  >
                    View More Projects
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