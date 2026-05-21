"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import { Button } from "./Button";

export function Hero() {
  const reduced = useReducedMotion();
  const fade = reduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section className="relative pt-28 md:pt-32 pb-20 md:pb-28 bg-cream">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Eyebrow + headline */}
        <motion.div
          {...fade}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-5xl"
        >
          <div className="eyebrow">{site.location} · Six private residences</div>
          <h1 className="mt-5 font-serif text-[44px] leading-[1.02] tracking-tightish md:text-[88px]">
            A home <em className="font-serif italic text-coralDeep">in the painted heart</em> of Willemstad.
          </h1>
        </motion.div>

        {/* Photo slot — replace the src in this file with the real hero photo */}
        <motion.div
          {...fade}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative mt-10 md:mt-14 aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-sand"
        >
          {/* TODO: replace with real hero photography (Handelskade waterfront) */}
          <Image
            src="https://images.unsplash.com/photo-1583089580068-c5d0c0e0d2bc?auto=format&fit=crop&w=2400&q=80"
            alt="Colorful colonial facades along the Handelskade waterfront in Punda, Willemstad"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Tagline + CTAs below the photo */}
        <motion.div
          {...fade}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          className="mt-10 md:mt-14 grid md:grid-cols-12 gap-8 items-end"
        >
          <p className="md:col-span-7 text-lg md:text-xl leading-relaxed text-graphite max-w-prose2">
            {site.projectTagline} Six residences across three floors — elevator, private parking,
            private balconies, steps from the Queen Emma bridge.
          </p>
          <div className="md:col-span-5 md:justify-self-end flex flex-wrap gap-3">
            <Button href="/residences" variant="primary">View the residences</Button>
            <Button href="/contact" variant="outline">Register interest</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
