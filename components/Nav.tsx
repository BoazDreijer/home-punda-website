"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

const links = [
  { href: "/residences", label: "Residences" },
  { href: "/location", label: "Location" },
  { href: "/why-punda", label: "Why Punda" },
  { href: "/contact", label: "Register Interest" }
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Focus management: focus first mobile link on open; return focus to toggle on close.
  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    } else if (document.activeElement && (document.activeElement as HTMLElement).closest("#mobile-nav")) {
      toggleRef.current?.focus();
    }
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-ink/10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-cream focus:px-3 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center"
            aria-label={`${site.projectName} home`}
            translate="no"
          >
            <span className="font-serif text-2xl md:text-[1.625rem] tracking-tightish">
              {site.projectName}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm tracking-wide transition-colors duration-200 hover:text-forestDeep"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            ref={toggleRef}
            type="button"
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-ink/15 transition-colors duration-200 hover:bg-ink/5"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
              <path
                d={open ? "M2 2 L16 10 M16 2 L2 10" : "M0 1 H18 M0 6 H18 M0 11 H18"}
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="md:hidden border-t border-ink/10 bg-cream"
        >
          <ul className="px-6 py-4 flex flex-col gap-1">
            {links.map((l, i) => (
              <li key={l.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base transition-colors duration-200 hover:text-forestDeep focus-visible:text-forestDeep"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
