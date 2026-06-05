"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduced = useReducedMotion();
  const fade = reduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-sand">
      {/* TODO: replace src with the real building-façade photo (e.g. /images/facade.jpg) */}
      <Image
        src="https://images.unsplash.com/photo-1583089580068-c5d0c0e0d2bc?auto=format&fit=crop&w=2400&q=80"
        alt="Façade of Home Punda, Willemstad"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Subtle gradient at the bottom so the headline stays legible against any photo */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/55 via-ink/20 to-transparent" />

      <div className="relative z-10 flex h-full items-end pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] w-full px-6 md:px-10">
          <motion.h1
            {...fade}
            transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
            className="max-w-5xl font-serif text-cream text-[44px] leading-[1.02] tracking-tightish md:text-[88px] text-balance"
          >
            A home <em className="font-serif italic text-cream/90">in the painted heart</em> of Willemstad.
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
