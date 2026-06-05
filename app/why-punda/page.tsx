import { Container } from "@/components/Container";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";

export const metadata = {
  title: "Why Punda",
  description: "The investment case, heritage, incentives, and lifestyle."
};

const cases = [
  {
    eyebrow: "Heritage",
    title: "A UNESCO address.",
    body: "Punda is part of the inscribed historic area of Willemstad. Façades are protected, the streets are walkable, and the character compounds — heritage neighbourhoods don’t get rebuilt."
  },
  {
    eyebrow: "Incentives",
    title: "No transfer tax.",
    body: "Eligible buyers benefit from Curaçao’s transfer-tax incentive on new residences in the historic district — meaningful savings at closing. Speak with us for current eligibility."
  },
  {
    eyebrow: "Lifestyle",
    title: "Walk to dinner. Swim before breakfast.",
    body: "From your door, two minutes to the waterfront, five to the synagogue, twenty to the beach. The island’s best dining sits on your street, not in your car."
  },
  {
    eyebrow: "Investment",
    title: "Strong rental fundamentals.",
    body: "Year-round demand, growing tourism arrivals, and a tight supply of heritage residences. Home Punda is configured for both long-stay residence and managed short-stay rental."
  }
];

export default function WhyPundaPage() {
  return (
    <>
      <header className="pt-40 pb-16">
        <Container>
          <SectionEyebrow label="Why Punda" />
          <h1 className="mt-6 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02] max-w-4xl">
            A second home that <em className="text-forestDeep">earns its keep</em>.
          </h1>
        </Container>
      </header>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
            {cases.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <article>
                  <div className="eyebrow text-forestDeep">{c.eyebrow}</div>
                  <h2 className="mt-4 font-serif text-3xl md:text-4xl tracking-tightish leading-[1.05] text-pretty">{c.title}</h2>
                  <p className="mt-5 text-lg text-graphite leading-relaxed max-w-prose2">{c.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-bone py-20">
        <Container>
          <div className="grid md:grid-cols-4 gap-10">
            <Stat n="06" label="Private residences" />
            <Stat n="03" label="Floors with elevator" />
            <Stat n="01" label="UNESCO district" />
            <Stat n="0%" label="Transfer tax (eligible)" />
          </div>
        </Container>
      </section>

      <CTABand
        title="Talk to us, on or off the record."
        body="Whether you’re exploring residency, a second home, or an investment — we’re happy to share the numbers."
        cta={{ href: "/contact", label: "Start a conversation" }}
      />
    </>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-5xl md:text-6xl tracking-tightish tabular">{n}</div>
      <div className="mt-3 eyebrow">{label}</div>
    </div>
  );
}
