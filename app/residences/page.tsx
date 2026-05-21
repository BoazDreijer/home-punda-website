import { Container } from "@/components/Container";
import { ResidenceCard } from "@/components/ResidenceCard";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABand } from "@/components/CTABand";
import { residences, headlinePriceRange } from "@/data/residences";
import { formatUsd } from "@/lib/format";

export const metadata = {
  title: "The Residences",
  description: "Six private residences across three floors in Punda, Willemstad."
};

export default function ResidencesPage() {
  const byFloor = [1, 2, 3].map((f) => ({
    floor: f as 1 | 2 | 3,
    units: residences.filter((r) => r.floor === f)
  }));

  return (
    <>
      <header className="pt-40 pb-16">
        <Container>
          <SectionEyebrow label="The Residences" />
          <h1 className="mt-6 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02] max-w-4xl">
            Six homes, <em className="text-tealDeep">three floors</em>, one painted address.
          </h1>
          <p className="mt-6 text-lg text-graphite max-w-prose2">
            Residences from <strong>{formatUsd(headlinePriceRange.from)}</strong> to{" "}
            <strong>{formatUsd(headlinePriceRange.to)}</strong>. Each home has private parking,
            elevator access, and a private balcony or terrace.
          </p>
        </Container>
      </header>

      {byFloor.map((group, gi) => (
        <section key={group.floor} className={gi % 2 ? "bg-bone" : ""}>
          <Container className="py-20">
            <div className="flex items-baseline justify-between mb-12">
              <div>
                <div className="eyebrow">Floor {String(group.floor).padStart(2, "0")}</div>
                <h2 className="mt-3 font-serif text-3xl md:text-4xl tracking-tightish">
                  {group.floor === 1 && "Entry level"}
                  {group.floor === 2 && "Mid floor"}
                  {group.floor === 3 && "Top floor"}
                </h2>
              </div>
              <div className="text-sm text-mist">{group.units.length} residences</div>
            </div>
            <div className="grid md:grid-cols-2 gap-10 md:gap-14">
              {group.units.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.05}>
                  <ResidenceCard r={r} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <CTABand title="Private viewings, on request." body="Reserve a quiet preview of any available residence." cta={{ href: "/contact", label: "Request a viewing" }} />
    </>
  );
}
