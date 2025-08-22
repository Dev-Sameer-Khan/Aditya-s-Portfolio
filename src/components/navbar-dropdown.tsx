"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown, Briefcase, User, Mail, Heart } from "lucide-react";

export interface DropdownItem {
  label: string;
  href: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface DropdownSection {
  heading?: string;
  items: DropdownItem[];
}

interface NavbarDropdownProps {
  label?: string;
  sections?: DropdownSection[];
  align?: "left" | "center" | "right";
  columns?: 1 | 2 | 3;
}

const navigationItems = [
  {
    label: "Works",
    href: "/works", 
    description: "Portfolio & projects showcase",
    icon: Briefcase
  },
  {
    label: "About",
    href: "/about",
    description: "Learn about my story & experience", 
    icon: User
  },
  {
    label: "Contact",
    href: "/schedule-demo",
    description: "Get in touch for collaborations",
    icon: Mail
  },
  {
    label: "Let's Connect",
    href: "/join-up", 
    description: "Social links & networking",
    icon: Heart
  }
];

export function NavbarDropdown({
  label = "Menu",
  sections = [],
  align = "left", 
  columns = 1,
}: NavbarDropdownProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const handlePointerEnter = () => setOpen(true);
  const handlePointerLeave = () => setOpen(false);

  const handleToggle = () => setOpen(!open);

  const handleBlur: React.FocusEventHandler<HTMLDivElement> = (event) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !event.currentTarget.contains(next)) {
      setOpen(false);
    }
  };

  const handleItemClick = (href: string) => {
    console.log('Navigating to:', href); // Debug log
    setOpen(false);
    
    // Try router.push first, fallback to window.location
    try {
      router.push(href);
    } catch (error) {
      console.error('Router push failed, using window.location:', error);
      window.location.href = href;
    }
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [open]);

  const panelAlignment =
    align === "center"
      ? "left-1/2 -translate-x-1/2"
      : align === "right"
        ? "right-0"
        : "left-0";

  return (
    <div
      ref={containerRef}
      className="relative block lg:hidden"
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      onFocus={handlePointerEnter}
      onBlur={handleBlur}
    >
      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        className={cn(
          "inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-all duration-200",
          "rounded-full hover:bg-white/5 backdrop-blur-sm touch-manipulation active:scale-95",
          "min-h-[44px] min-w-[44px] justify-center", // Ensure minimum touch target size
          open && "text-foreground bg-white/5"
        )}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {label}
        <ChevronDown 
          className={cn(
            "h-3 w-3 transition-transform duration-200",
            open && "rotate-180"
          )} 
        />
      </button>

      {/* Dropdown Panel */}
      <div
        role="menu"
        className={cn(
          "absolute top-full mt-2 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_30px_rgba(0,0,0,0.12)] p-4",
          panelAlignment,
          open ? "visible opacity-100 scale-100" : "invisible opacity-0 scale-95",
          "transition-all duration-200 ease-out transform-gpu"
        )}
      >
        {/* Navigation Items Grid */}
        <div className="space-y-1">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              role="menuitem"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleItemClick(item.href);
              }}
              className={cn(
                "w-full text-left group rounded-lg px-4 py-4 transition-all duration-200",
                "hover:bg-white/10 hover:backdrop-blur-sm hover:-translate-y-0.5 hover:shadow-lg",
                "focus:bg-white/10 focus:outline-none focus:-translate-y-0.5",
                "border border-transparent hover:border-white/20 focus:border-white/20",
                "touch-manipulation active:scale-95"
              )}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className="flex-shrink-0 p-1.5 rounded-md bg-white/10 group-hover:bg-[var(--accent-green)]/20 transition-colors duration-200">
                  <item.icon className="h-4 w-4 text-foreground/70 group-hover:text-[var(--accent-green)] transition-colors duration-200" />
                </div>
                
                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-foreground group-hover:text-white transition-colors duration-200">
                    {item.label}
                  </div>
                  {item.description && (
                    <div className="mt-0.5 text-xs text-foreground/60 group-hover:text-foreground/80 transition-colors duration-200 line-clamp-1">
                      {item.description}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="mt-3 pt-2 border-t border-white/10">
          <div className="text-xs text-foreground/40 text-center font-mono">
            Navigate • Explore • Connect
          </div>
        </div>
      </div>
    </div>
  );
}