import Link from "next/link";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-12 text-sm">
      <Container className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Brand and blurb */}
        <div>
          <div className="inline-flex items-center gap-2 font-semibold text-base">
            <span className="inline-block h-3 w-3 rounded-sm bg-[var(--accent-green)]" aria-hidden />
            RegTech
          </div>
          <p className="mt-3 text-foreground/70">
            AI-driven compliance and analytics for brokers, SMEs, and financial firms.
          </p>
        </div>

        {/* Sitemap */}
        <div>
          <div className="font-semibold mb-3">Sitemap</div>
          <ul className="space-y-2 text-foreground/80">
            <li><Link href="#solutions" className="hover:underline">Solutions</Link></li>
            <li><Link href="#features" className="hover:underline">Features</Link></li>
            <li><Link href="#pricing" className="hover:underline">Pricing</Link></li>
            <li><Link href="#testimonials" className="hover:underline">Case Studies</Link></li>
            <li><Link href="#resources" className="hover:underline">Resources</Link></li>
            <li><Link href="#contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="font-semibold mb-3">Contact</div>
          <ul className="space-y-2 text-foreground/80">
            <li>Email: <a className="hover:underline" href="mailto:support@regtech.ai">adi1423tya@gmail.com</a></li>
            <li>Support: <a className="hover:underline" href="mailto:help@regtech.ai">adi1423tya@gmail.com</a></li>
            <li>Sales: <a className="hover:underline" href="mailto:sales@regtech.ai">adi1423tya@gmail.com</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <div className="font-semibold mb-3">Follow</div>
          <div className="flex gap-3 text-foreground/70">
            <Link href="https://x.com/Motion_Viz" target="_blank" className="hover:text-foreground">Twitter</Link>
            <Link href="https://www.linkedin.com/in/adityak777/" target="_blank" className="hover:text-foreground">LinkedIn</Link>
            <Link href="https://github.com/adi0900" target="_blank" className="hover:text-foreground">GitHub</Link>
          </div>
        </div>
      </Container>

      <Container className="mt-10 flex flex-col items-center justify-between gap-3 md:flex-row">
        <div className="text-foreground/60">© 2025 RegTech. All rights reserved.</div>
        <div className="flex items-center gap-4 text-foreground/70">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <span aria-hidden>•</span>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
        </div>
      </Container>
    </footer>
  );
}
