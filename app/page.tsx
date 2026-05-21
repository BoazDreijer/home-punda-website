import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Reveal } from "@/components/Reveal";
import { ResidenceCard } from "@/components/ResidenceCard";
import { CTABand } from "@/components/CTABand";
import { Button } from "@/components/Button";
import { residences, headlinePriceRange } from "@/data/residences";
import { formatUsd } from "@/lib/format";
import { site } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureStrip />

      {/* WELCOME / STORY */}
      <section className="py-28 md:py-40">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 md:gap-20 items-start">
            <div className="md:col-span-5">
              <SectionEyebrow index="01" label="The welcome" />
              <h2 className="mt-6 font-serif text-4xl md:text-6xl tracking-tightish leading-[1.02]">
                A quiet luxury, set against <em className="text-coralDeep">Caribbean color</em>.
              </h2>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Reveal>
                <p className="text-lg md:text-xl leading-relaxed text-graphite max-w-prose2">
                  {site.projectName} sits on a quiet lane behind the painted facades of Handelskade,
                  in the UNESCO old town. Six residences across three floors — designed with the calm of
                  a French maison and the joy of a Caribbean afternoon. Open plans, generous balconies,
                  oak floors, and rooms that hold the sun.
                </p>
                <div className="mt-10 hairline" />
                <dl className="mt-8 grid grid-cols-3 gap-6">
                  <div>
                    <dt className="eyebrow">Residences</dt>
                    <dd className="font-serif text-3xl mt-1">06</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Floors</dt>
                    <dd className="font-serif text-3xl mt-1">03</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">From</dt>
                    <dd className="font-serif text-3xl mt-1">{formatUsd(headlinePriceRange.from).replace(".00", "")}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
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
                Six homes, each one different.
              </h2>
              <p className="mt-5 text-mist text-lg">
                Residences from {formatUsd(headlinePriceRange.from)} to {formatUsd(headlinePriceRange.to)}.
              </p>
            </div>
            <Button href="/residences" variant="outline">All residences</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
            {residences.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.04}>
                <ResidenceCard r={r} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* LOCATION TEASER */}
      <section className="py-28 md:py-40">
        <Container>
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
            <Reveal className="md:col-span-6">
              <div className="relative aspect-[5/6] arch overflow-hidden bg-sky/20">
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
                <li className="flex items-center gap-2"><Dot color="coral" />Handelskade — 2 min</li>
                <li className="flex items-center gap-2"><Dot color="teal" />Queen Emma bridge — 3 min</li>
                <li className="flex items-center gap-2"><Dot color="ochre" />Mikvé Israel synagogue — 5 min</li>
                <li className="flex items-center gap-2"><Dot color="sky" />Floating market — 4 min</li>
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
              { tag: "Construction", title: "Heritage façade restored", date: "March 2026" },
              { tag: "Design", title: "Kitchens specified in honed marble", date: "February 2026" },
              { tag: "Sales", title: "Residence 2A reserved", date: "January 2026" }
            ].map((n, i) => (
              <Reveal key={n.title} delay={i * 0.05}>
                <article className="group">
                  <div className="eyebrow text-tealDeep">{n.tag}</div>
                  <h4 className="mt-3 font-serif text-2xl tracking-tightish leading-snug group-hover:text-coralDeep transition-colors">
                    {n.title}
                  </h4>
                  <div className="mt-3 text-sm text-mist">{n.date}</div>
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

function Dot({ color }: { color: "coral" | "teal" | "ochre" | "sky" }) {
  const map = { coral: "bg-coral", teal: "bg-teal", ochre: "bg-ochre", sky: "bg-sky" };
  return <span className={`h-2 w-2 rounded-full ${map[color]}`} aria-hidden />;
}
