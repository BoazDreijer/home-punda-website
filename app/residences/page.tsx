import { Container } from "@/components/Container";
import { FloorCard } from "@/components/FloorCard";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABand } from "@/components/CTABand";
import { floors, headlinePriceRange } from "@/data/residences";
import { formatUsd } from "@/lib/format";

export const metadata = {
  title: "The Residences",
  description:
    "Three floors of residences in Punda, Willemstad. Each floor sold as two homes of ~150 m² or one full-floor residence of ~300 m²."
};

export default function ResidencesPage() {
  return (
    <>
      <header className="pt-40 pb-16">
        <Container>
          <SectionEyebrow label="The Residences" />
          <h1 className="mt-6 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02] max-w-4xl">
            Three floors. <em className="text-forestDeep">Two ways to live</em> on each.
          </h1>
          <p className="mt-6 text-lg text-graphite max-w-prose2">
            Each floor at Home Punda is offered as <strong>two half-floor residences of ~150&nbsp;m²</strong> or as <strong>one full-floor residence of ~300&nbsp;m²</strong>. Final configuration of each floor is decided during pre-sales.
          </p>
          <p className="mt-3 text-sm text-mist max-w-prose2">
            Range: <span className="tabular">{formatUsd(headlinePriceRange.halfFloorFrom)}</span> for a half-floor entry residence to <span className="tabular">{formatUsd(headlinePriceRange.to)}</span> for the full-floor penthouse.
          </p>
        </Container>
      </header>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {floors.map((f, i) => (
              <Reveal key={f.slug} delay={i * 0.05}>
                <FloorCard floor={f} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABand
        title="Private viewings, on request."
        body="Reserve a quiet preview of any floor, half-floor or full-floor."
        cta={{ href: "/contact", label: "Request a viewing" }}
      />
    </>
  );
}
