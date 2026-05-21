import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/InquiryForm";
import { residences } from "@/data/residences";
import { formatUsd } from "@/lib/format";
import { Button } from "@/components/Button";

export function generateStaticParams() {
  return residences.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const r = residences.find((x) => x.slug === params.slug);
  if (!r) return {};
  return {
    title: r.name,
    description: r.shortDescription,
    openGraph: { title: r.name, description: r.shortDescription, images: [r.gallery[0]] }
  };
}

export default function ResidencePage({ params }: { params: { slug: string } }) {
  const r = residences.find((x) => x.slug === params.slug);
  if (!r) notFound();
  const idx = residences.findIndex((x) => x.slug === r.slug);
  const next = residences[(idx + 1) % residences.length];

  return (
    <>
      {/* HERO */}
      <header className="pt-32 pb-10">
        <Container>
          <Link href="/residences" className="eyebrow link-quiet">← All residences</Link>
          <div className="mt-6 grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="flex items-center gap-3">
                <StatusBadge status={r.status} />
                <span className="eyebrow">Floor {r.floor} · Unit {r.unitLabel}</span>
              </div>
              <h1 className="mt-5 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02]">
                {r.name}
              </h1>
              <p className="mt-5 text-lg text-graphite max-w-prose2">{r.shortDescription}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <div className="eyebrow">Price from</div>
              <div className="font-serif text-4xl md:text-5xl mt-1">{formatUsd(r.priceUsd)}</div>
            </div>
          </div>
        </Container>
      </header>

      {/* GALLERY */}
      <section>
        <Container>
          <div className="grid grid-cols-12 gap-3 md:gap-5">
            <div className="col-span-12 md:col-span-8 relative aspect-[16/10] arch overflow-hidden">
              <Image src={r.gallery[0]} alt={`${r.name} — interior`} fill priority sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" />
            </div>
            <div className="col-span-6 md:col-span-4 relative aspect-square md:aspect-[4/5] arch overflow-hidden">
              <Image src={r.gallery[1] ?? r.gallery[0]} alt={`${r.name} — detail`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
            </div>
            <div className="col-span-6 md:col-span-4 md:col-start-1 relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden">
              <Image src={r.gallery[2] ?? r.gallery[0]} alt={`${r.name} — interior view`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
            </div>
            <div className="col-span-12 md:col-span-8 relative aspect-[16/8] rounded-2xl overflow-hidden bg-sand">
              <Image src={r.gallery[0]} alt={`${r.name} — full view`} fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      {/* SPECS */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-7">
              <div className="eyebrow">Specifications</div>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl tracking-tightish leading-[1.05]">
                Considered, down to the joinery.
              </h2>
              <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-4">
                {r.features.map((f) => (
                  <li key={f} className="flex gap-3 text-base">
                    <span aria-hidden className="text-coralDeep mt-1">◇</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="md:col-span-4 md:col-start-9">
              <div className="rounded-3xl border border-ink/15 p-8 bg-cream">
                <div className="eyebrow">At a glance</div>
                <dl className="mt-5 space-y-4 text-sm">
                  <Row label="Floor" value={`Floor ${r.floor} (${r.floor === 3 ? "top" : r.floor === 1 ? "entry" : "mid"})`} />
                  <Row label="Bedrooms" value={String(r.beds)} />
                  <Row label="Bathrooms" value={String(r.baths)} />
                  <Row label="Interior" value={`${r.sizeSqm} m²`} />
                  <Row label="Balcony" value={r.balcony} />
                  <Row label="Parking" value={r.parking} />
                  <Row label="Status" value={r.status} />
                </dl>
                <div className="mt-8">
                  <Button href="#inquire" variant="primary" className="w-full">Inquire about this residence</Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* FLOOR PLAN */}
      <section className="bg-bone py-24">
        <Container>
          <div className="eyebrow mb-3">Floor plan</div>
          <h2 className="font-serif text-3xl md:text-4xl tracking-tightish mb-10">Plan & orientation</h2>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-cream border border-ink/10">
            {/* TODO: replace with real floor plan asset */}
            <Image src={r.floorPlan} alt={`${r.name} — floor plan`} fill sizes="100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      {/* INQUIRY */}
      <section id="inquire" className="py-24 md:py-32">
        <Container size="narrow">
          <Reveal>
            <div className="eyebrow">Register interest</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl tracking-tightish leading-[1.05]">
              Inquire about <em>{r.name}</em>.
            </h2>
            <p className="mt-4 text-graphite max-w-prose2">
              A member of our team will respond personally, within 24 hours.
            </p>
            <div className="mt-10">
              <InquiryForm defaultUnit={r.slug} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* NEXT */}
      <section className="border-t border-ink/10 py-16">
        <Container>
          <div className="flex items-end justify-between">
            <div>
              <div className="eyebrow">Next residence</div>
              <Link href={`/residences/${next.slug}`} className="mt-2 inline-block font-serif text-3xl md:text-4xl tracking-tightish link-quiet">
                {next.name} →
              </Link>
            </div>
            <Link href="/residences" className="link-quiet text-sm">All residences</Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="text-mist">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
