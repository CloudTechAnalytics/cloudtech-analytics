import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/* Layout pieces shared by the Meet CloudTech chapters. */

export function Chapter({ n, id, label, tone = "light", children, className = "" }: { n: number; id: string; label: string; tone?: "light" | "tint" | "navy"; children: ReactNode; className?: string }) {
  const bg = tone === "navy" ? "bg-navy text-white" : tone === "tint" ? "bg-ivory" : "bg-white dark:bg-paper";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${bg} py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <Reveal>
          <p className={`flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.22em] ${tone === "navy" ? "text-gold" : "text-brass-dark"}`}>
            <span className="font-serif text-[1.05rem] tracking-normal">{String(n).padStart(2, "0")}</span>
            <span aria-hidden className={`h-px w-10 ${tone === "navy" ? "bg-gold/60" : "bg-gold"}`} />
            {label}
          </p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Headline({ id, children, light }: { id: string; children: ReactNode; light?: boolean }) {
  return (
    <Reveal>
      <h2 id={`${id}-title`} className={`mt-6 max-w-4xl font-serif text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-[3.4rem] lg:text-[4rem] ${light ? "text-white" : ""}`}>
        {children}
      </h2>
    </Reveal>
  );
}

export function ExternalLink({ href, children, light }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-12 items-center gap-2 rounded-lg px-6 py-3 text-[0.9375rem] font-semibold transition-colors ${
        light ? "bg-gold text-navy hover:bg-gold-soft" : "bg-navy text-white hover:bg-navy-2"
      }`}
    >
      {children}
      <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-px group-hover:translate-x-0.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
