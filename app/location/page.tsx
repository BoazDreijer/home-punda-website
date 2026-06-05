import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";

export const metadata = {
  title: "Location · Punda, Willemstad",
  description: "A walkable UNESCO heritage neighbourhood, steps from the sea."
};

const highlights = [
  { tag: "Heritage", title: "Mikvé Israel-Emanuel", note: "Oldest synagogue in the Americas (1732). Three minutes on foot." },
  { tag: "Waterfront", title: "Queen Emma bridge", note: "The floating pontoon bridge connects Punda and Otrobanda — two minutes away." },
  { tag: "Market", title: "Floating market", note: "Daily produce and fish brought in from Venezuela, along the Sha Caprileskade." },
  { tag: "Dining", title: "Plein & Pietermaai", note: "From oysters and rum to Indonesian rijsttafel — most of the island’s best dinner is a five-minute walk." },
  { tag: "Beach", title: "Mambo Beach", note: "Twenty minutes by car — soft sand, calm water, restaurants on the shore." },
  { tag: "Airport", title: "Hato International (CUR)", note: "Direct flights to Amsterdam, Miami, NYC. Twenty minutes from the front door." }
];

export default function LocationPage() {
  return (
    <>
      <header className="pt-40 pb-16">
        <Container>
          <SectionEyebrow label="The Neighbourhood" />
          <h1 className="mt-6 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02] max-w-4xl">
            Punda — the <em className="text-forestDeep">painted heart</em> of Willemstad.
          </h1>
          <p className="mt-6 text-lg text-graphite max-w-prose2">
            A walkable UNESCO World Heritage district, set against the Caribbean. Pastel colonial
            facades, an old synagogue, open-air markets, and the floating bridge that links Punda to
            Otrobanda across the harbor.
          </p>
        </Container>
      </header>

      <section>
        <Container>
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-sand">
            {/* TODO: replace with embedded map / aerial photo of Punda */}
            <Image
              src="https://images.unsplash.com/photo-1583089580068-c5d0c0e0d2bc?auto=format&fit=crop&w=2000&q=80"
              alt="Handelskade waterfront in Punda"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.04}>
                <article>
                  <div className="eyebrow text-forestDeep">{h.tag}</div>
                  <h3 className="mt-3 font-serif text-3xl tracking-tightish leading-snug">{h.title}</h3>
                  <p className="mt-3 text-graphite leading-relaxed max-w-prose2">{h.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-bone py-20">
        <Container>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-ink/10">
            {/* TODO: embed Google Maps / Mapbox here */}
            <iframe
              title="Map of Punda, Willemstad, Curaçao"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-68.945%2C12.105%2C-68.920%2C12.122&layer=mapnik&marker=12.108%2C-68.933"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          </div>
        </Container>
      </section>

      <CTABand
        title="Walk the neighbourhood with us."
        body="We host private walking tours of Punda for serious inquiries — bring questions, leave with the feel of the place."
        cta={{ href: "/contact", label: "Arrange a private tour" }}
      />
    </>
  );
}
