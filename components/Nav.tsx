"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/config/site";

const links = [
  { href: "/residences", label: "Residences" },
  { href: "/location", label: "Location" },
  { href: "/why-punda", label: "Why Punda" },
  { href: "/contact", label: "Register Interest" }
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-ink/10">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-cream focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.projectName} home`}>
            <span className="inline-block h-2 w-2 rounded-full bg-coral transition-transform group-hover:scale-150" />
            <span className="font-serif text-lg md:text-xl tracking-tightish">
              {site.projectName}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm tracking-wide link-quiet hover:text-tealDeep"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-ink/15"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
              <path d={open ? "M2 2 L16 10 M16 2 L2 10" : "M0 1 H18 M0 6 H18 M0 11 H18"} stroke="currentColor" strokeWidth="1.4" fill="none" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-nav" className="md:hidden border-t border-ink/10 bg-cream">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-base">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
