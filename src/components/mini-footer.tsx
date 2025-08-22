"use client";

import Link from "next/link";
import { Container } from "@/components/container";

export function MiniFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 py-2 sm:py-3 relative flex items-center justify-between text-xs sm:text-sm">
        {/* Left: email */}
        <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=How%20are%20you%20doing%20today?&body=Ask%20Me%20Anything."
  target="_blank"
  rel="noopener noreferrer"
  className="text-foreground/70 hover:text-foreground transition-colors truncate"
  onClick={(e) => {
    e.preventDefault();
    const url =
      "https://mail.google.com/mail/?view=cm&fs=1&to=adi1423tya@gmail.com&su=How%20are%20you%20doing%20today?&body=Feel%20free%20to%20ask%20me%20anything.";
    window.open(url, "_blank", "noopener,noreferrer");
  }}
>
  adi1423tya@gmail.com
</a>



        {/* Center: tagline (kept truly centered regardless of side widths) */}
        <span className="absolute left-1/2 -translate-x-1/2 text-center text-foreground/70 whitespace-nowrap px-2 hidden sm:block">
          Just an ordinary designer. From India with love.
        </span>

        {/* Right: social links */}
        <nav className="ml-auto flex items-center gap-2 sm:gap-4">
          <Link href="https://www.instagram.com/aditya_09_28/" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors hidden sm:inline">
            Instagram
          </Link>
          <Link href="https://x.com/Motion_Viz" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors">
            X
          </Link>
          <Link href="https://www.linkedin.com/in/adityak777/" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors">
            LinkedIn
          </Link>
        </nav>
      </div>
    </footer>
  );
}


