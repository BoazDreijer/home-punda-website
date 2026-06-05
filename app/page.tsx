import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Reveal } from "@/components/Reveal";
import { FloorCard } from "@/components/FloorCard";
import { CTABand } from "@/components/CTABand";
import { Button } from "@/components/Button";
import { floors, headlinePriceRange } from "@/data/residences";
import { formatUsd, formatUsdRound, formatMonthYear } from "@/lib/format";
import { site } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* INTRO — sits directly below the full-screen hero */}
      <section className="pt-20 md:pt-28 pb-12 md:pb-16">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <h2 className="font-serif text-4xl md:text-5xl tracking-tightish leading-[1.05]">
                Six private residences
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-lg md:text-xl leading-relaxed text-graphite max-w-prose2">
                {site.projectTagline} Six residences across three floors — elevator, private
                parking, private balconies, steps from the Queen Emma bridge.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/residences" variant="primary">View the residences</Button>
                <Button href="/contact" variant="outline">Register interest</Button>
              </div>
            </div>
          </div>

          <div className="hairline mt-16 md:mt-20" />
          <dl className="mt-12 md:mt-16 grid grid-cols-3 gap-6 md:gap-10">
            <div>
              <dt className="eyebrow">Floors</dt>
              <dd className="font-serif text-2xl md:text-3xl mt-2 tabular">03</dd>
            </div>
            <div>
              <dt className="eyebrow">Per residence</dt>
              <dd className="font-serif text-2xl md:text-3xl mt-2 tabular">150&nbsp;m²</dd>
              <dd className="mt-1 text-xs text-mist">or 300&nbsp;m² full-floor</dd>
            </div>
            <div>
              <dt className="eyebrow">From</dt>
              <dd className="font-serif text-2xl md:text-3xl mt-2 tabular">{formatUsdRound(headlinePriceRange.from)}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <FeatureStrip />

      {/* TWO STREETS, TWO FACES — the building's architectural pitch */}
      <section className="py-28 md:py-40 bg-cream">
        <Container>
          <div className="max-w-3xl mb-16 md:mb-20">
            <SectionEyebrow index="01" label="The building" />
            <h2 className="mt-6 font-serif text-4xl md:text-6xl tracking-tightish leading-[1.02] text-pretty">
              One building. <em className="text-forestDeep">Two streets.</em> Two faces.
            </h2>
            <p className="mt-6 text-lg text-graphite max-w-prose2">
              Home Punda runs from <span translate="no">Prinsenstraat&nbsp;84</span> through to <span translate="no">Wolkstraat</span> — two of Punda’s most distinct addresses. Two front doors, two characters, two architectural moments. One residence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {/* PRINSENSTRAAT — modern, stately */}
            <article>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-ink">
                {/* TODO: replace with real Prinsenstraat-façade render or photo */}
                <Image
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80"
                  alt="Modern stately urban façade reference — Prinsenstraat side"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-cream">
                  <div className="eyebrow text-cream/75">Side I</div>
                  <h3 className="mt-2 font-serif text-3xl md:text-4xl tracking-tightish" translate="no">
                    Prinsenstraat
                  </h3>
                  <p className="mt-1 text-sm text-cream/85">The modern, urban face.</p>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="font-serif text-2xl tracking-tightish text-pretty">
                  Stately, on a quiet shopping street.
                </h4>
                <p className="mt-3 text-graphite leading-relaxed max-w-prose2">
                  <span translate="no">Prinsenstraat</span> is car-light — pedestrians, shopfronts, the calm of an old downtown. The façade matches: vertical, monumental, composed. High aluminium frames, deep window niches, a strong entrance, and evening lighting that turns the building into a presence on the street.
                </p>
                <ul className="mt-5 text-sm text-graphite space-y-1.5">
                  <li>· Vertical proportions, large openings</li>
                  <li>· Premium aluminium frames · deep niches</li>
                  <li>· Statement entrance · evening façade lighting</li>
                  <li>· Ground floor: a separate commercial unit on the street</li>
                </ul>
              </div>
            </article>

            {/* WOLKSTRAAT — warm, French */}
            <article>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand">
                {/* TODO: replace with real Wolkstraat-façade render or photo */}
                <Image
                  src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80"
                  alt="Warm French Parisian façade reference — Wolkstraat side"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-cream">
                  <div className="eyebrow text-cream/80">Side II</div>
                  <h3 className="mt-2 font-serif text-3xl md:text-4xl tracking-tightish" translate="no">
                    Wolkstraat
                  </h3>
                  <p className="mt-1 text-sm text-cream/90">The warm, residential face.</p>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="font-serif text-2xl tracking-tightish text-pretty">
                  Parisian rhythm — translated to the tropics.
                </h4>
                <p className="mt-3 text-graphite leading-relaxed max-w-prose2">
                  The <span translate="no">Wolkstraat</span> side reads as a French maison: pale stucco, French balconies, shutters, planters, ironwork detailing. A Haussmann sensibility, but at Caribbean latitude — soft colour, deep shade, plants spilling over wrought iron.
                </p>
                <ul className="mt-5 text-sm text-graphite space-y-1.5">
                  <li>· French balconies & loggias</li>
                  <li>· Shutters, planters, ornamental ironwork</li>
                  <li>· Warm pale stucco · canal-house rhythm</li>
                  <li>· Ground floor: residents’ entrance & private garage</li>
                </ul>
              </div>
            </article>
          </div>

          <div className="mt-16 md:mt-24 max-w-2xl mx-auto text-center">
            <p className="font-serif italic text-xl md:text-2xl text-graphite text-pretty">
              “Two characters that share a stair, an elevator, and one quiet UNESCO address.”
            </p>
          </div>
        </Container>
      </section>

      {/* THE RESIDENCES */}
      <section className="bg-bone py-24 md:py-36">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <SectionEyebrow index="02" label="The residences" />
              <h2 className="mt-6 font-serif text-4xl md:text-6xl tracking-tightish leading-[1.02] max-w-2xl">
                Three floors. Six half-floor homes — or three full floors.
              </h2>
              <p className="mt-5 text-mist text-lg max-w-prose2">
                Each floor is sold as <strong>two residences of ~150&nbsp;m²</strong> or as <strong>one full-floor residence of ~300&nbsp;m²</strong>. Prices from <span className="tabular">{formatUsd(headlinePriceRange.from)}</span> to <span className="tabular">{formatUsd(headlinePriceRange.to)}</span>.
              </p>
            </div>
            <Button href="/residences" variant="outline">All floors</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {floors.map((f, i) => (
              <Reveal key={f.slug} delay={i * 0.05}>
                <FloorCard floor={f} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* COLOR SECTION BREAK — contained dark-green panel on cream */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="rounded-3xl bg-forest text-cream p-8 md:p-12 lg:p-14 grid md:grid-cols-2 gap-8 md:gap-12 items-end">
            <div>
              <div className="eyebrow text-cream/70">On Punda</div>
              <p className="mt-4 font-serif text-2xl md:text-3xl lg:text-[2.25rem] tracking-tightish leading-[1.15] italic max-w-[22ch] text-pretty">
                &ldquo;The painted heart of Willemstad&nbsp;— a UNESCO district that has held its color for three hundred years.&rdquo;
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 md:gap-6 tabular">
              <Stat n="06" label="Residences" />
              <Stat n="03" label="Floors" />
              <Stat n="0%" label="Transfer tax" />
            </div>
          </div>
        </Container>
      </section>

      {/* LOCATION TEASER */}
      <section className="py-28 md:py-40">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            <Reveal className="md:col-span-6">
              <div className="relative aspect-[5/6] arch overflow-hidden bg-sand">
                {/* TODO: replace with neighborhood photo */}
                <Image
                  src="https://images.unsplash.com/photo-1583089580068-c5d0c0e0d2bc?auto=format&fit=crop&w=1400&q=80"
                  alt="Pastel colonial facades of Punda, Willemstad"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="md:col-span-5 md:col-start-8">
              <SectionEyebrow index="03" label="The neighbourhood" />
              <h2 className="mt-6 font-serif text-4xl md:text-5xl tracking-tightish leading-[1.05]">
                Steps from the Queen Emma bridge.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-graphite max-w-prose2">
                Punda is the painted heart of Willemstad — UNESCO heritage, the oldest synagogue in the
                Americas, open-air markets, and dinner anywhere you turn. The sea is a short walk; the
                airport, twenty minutes.
              </p>
              <ul className="mt-8 grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                <li className="flex items-center gap-2"><Dot />Handelskade — 2 min</li>
                <li className="flex items-center gap-2"><Dot />Queen Emma bridge — 3 min</li>
                <li className="flex items-center gap-2"><Dot />Mikvé Israel synagogue — 5 min</li>
                <li className="flex items-center gap-2"><Dot />Floating market — 4 min</li>
              </ul>
              <div className="mt-10">
                <Button href="/location" variant="ghost">Explore Punda</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* UPDATES / NEWS TEASER */}
      <section className="bg-cream border-y border-ink/10 py-20">
        <Container>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <SectionEyebrow index="04" label="Latest" />
              <h3 className="mt-4 font-serif text-3xl md:text-4xl tracking-tightish">News from the build</h3>
            </div>
            <Link href="/contact" className="link-quiet text-sm">Subscribe for updates →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { tag: "Construction", title: "Heritage façade restored", date: "2026-03-01" },
              { tag: "Design", title: "Kitchens specified in honed marble", date: "2026-02-01" },
              { tag: "Sales", title: "Residence 2A reserved", date: "2026-01-01" }
            ].map((n, i) => (
              <Reveal key={n.title} delay={i * 0.05}>
                <article className="group">
                  <div className="eyebrow text-forestDeep">{n.tag}</div>
                  <h4 className="mt-3 font-serif text-2xl tracking-tightish leading-snug group-hover:text-forestDeep transition-colors duration-200">
                    {n.title}
                  </h4>
                  <time dateTime={n.date} className="mt-3 block text-sm text-mist">
                    {formatMonthYear(n.date)}
                  </time>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />

      {/* CREDITS */}
      <section className="py-20">
        <Container>
          <div className="hairline mb-12" />
          <div className="grid md:grid-cols-4 gap-8 text-sm">
            <div>
              <div className="eyebrow mb-2">Developer</div>
              <div className="font-serif text-lg">{site.developer}</div>
            </div>
            <div>
              <div className="eyebrow mb-2">Architect</div>
              <div className="font-serif text-lg">{site.architect}</div>
            </div>
            <div>
              <div className="eyebrow mb-2">Broker</div>
              <div className="font-serif text-lg">{site.broker}</div>
            </div>
            <div>
              <div className="eyebrow mb-2">Inquiries</div>
              <a className="font-serif text-lg link-quiet" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Dot() {
  return <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />;
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-4xl md:text-5xl tracking-tightish leading-none">{n}</div>
      <div className="mt-3 eyebrow text-cream/80">{label}</div>
    </div>
  );
}
