import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/InquiryForm";
import { ComparisonSlider } from "@/components/ComparisonSlider";
import { floors } from "@/data/residences";
import { formatUsd } from "@/lib/format";
import { Button } from "@/components/Button";

export function generateStaticParams() {
  return floors.map((f) => ({ slug: f.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const f = floors.find((x) => x.slug === params.slug);
  if (!f) return {};
  return {
    title: `${f.label} — Floor ${f.number}`,
    description: f.shortDescription,
    openGraph: {
      title: `${f.label} — Floor ${f.number} · Home Punda`,
      description: f.shortDescription,
      images: [f.gallery[0]]
    }
  };
}

export default function FloorPage({ params }: { params: { slug: string } }) {
  const f = floors.find((x) => x.slug === params.slug);
  if (!f) notFound();
  const idx = floors.findIndex((x) => x.slug === f.slug);
  const isLast = idx === floors.length - 1;
  const next = floors[isLast ? 0 : idx + 1];

  const halfFrom = Math.min(...f.units.map((u) => u.priceUsd));
  const halfTo = Math.max(...f.units.map((u) => u.priceUsd));

  return (
    <>
      {/* HERO */}
      <header className="pt-32 pb-10">
        <Container>
          <Link href="/residences" className="eyebrow link-quiet">
            ← All floors
          </Link>
          <div className="mt-6 grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="eyebrow">Floor {String(f.number).padStart(2, "0")}</div>
              <h1 className="mt-3 font-serif text-5xl md:text-7xl tracking-tightish leading-[1.02]">
                {f.label}
              </h1>
              <p className="mt-5 text-lg text-graphite max-w-prose2">{f.description}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <div className="eyebrow">Price from</div>
              <div className="font-serif text-4xl md:text-5xl mt-1 tabular">
                {formatUsd(halfFrom)}
              </div>
              <div className="mt-1 text-sm text-mist">half-floor · 150&nbsp;m²</div>
            </div>
          </div>
        </Container>
      </header>

      {/* GALLERY */}
      <section>
        <Container>
          <div className="grid grid-cols-12 gap-3 md:gap-5">
            <div className="col-span-12 md:col-span-8 relative aspect-[16/10] arch overflow-hidden">
              <Image
                src={f.gallery[0]}
                alt={`${f.label} — interior`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-6 md:col-span-4 relative aspect-square md:aspect-[4/5] arch overflow-hidden">
              <Image
                src={f.gallery[1] ?? f.gallery[0]}
                alt={`${f.label} — detail`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-6 md:col-span-4 md:col-start-1 relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={f.gallery[2] ?? f.gallery[0]}
                alt={`${f.label} — interior view`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-12 md:col-span-8 relative aspect-[16/8] rounded-2xl overflow-hidden bg-sand">
              <Image
                src={f.gallery[f.gallery.length - 1]}
                alt={`${f.label} — additional view`}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* TWO WAYS TO LIVE — half-floor vs full-floor */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="max-w-3xl mb-12">
            <div className="eyebrow">Two ways to live</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl tracking-tightish leading-[1.05] text-pretty">
              Take half a floor — or the whole floor.
            </h2>
            <p className="mt-5 text-graphite text-lg max-w-prose2">
              Floor {f.number} is offered as <strong>two residences of ~150&nbsp;m²</strong> (A and B) or as <strong>one residence of ~300&nbsp;m²</strong>. Both layouts share the same kitchen quality, loggia generosity and ceiling height; the full-floor option simply combines them into a single home.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {/* HALF-FLOOR PANEL */}
            <article id="half-floor" className="rounded-3xl border border-ink/15 p-8 md:p-10 bg-cream">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="eyebrow">Option I</div>
                  <h3 className="mt-2 font-serif text-3xl tracking-tightish">
                    Two residences · 150&nbsp;m² each
                  </h3>
                </div>
                <div className="text-right">
                  <div className="eyebrow">From</div>
                  <div className="font-serif text-2xl tabular">{formatUsd(halfFrom)}</div>
                  <div className="text-xs text-mist tabular">to {formatUsd(halfTo)}</div>
                </div>
              </div>

              <ul className="mt-6 space-y-5">
                {f.units.map((u) => (
                  <li
                    key={u.code}
                    id={`unit-${u.code.toLowerCase()}`}
                    className="rounded-2xl bg-bone p-5 md:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-serif text-xl tracking-tightish">{u.name}</h4>
                          <StatusBadge status={u.status} />
                        </div>
                        <div className="mt-1 text-sm text-mist tabular">
                          {u.beds}&nbsp;bed · {u.baths}&nbsp;bath · 150&nbsp;m²
                        </div>
                        <p className="mt-3 text-sm text-graphite max-w-prose2">{u.shortDescription}</p>
                        <ul className="mt-3 text-xs text-mist space-y-0.5">
                          <li>· {u.balcony}</li>
                          <li>· {u.parking}</li>
                        </ul>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="eyebrow">Price</div>
                        <div className="font-serif text-lg tabular">{formatUsd(u.priceUsd)}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Button href="#inquire" variant="outline" className="w-full">
                  Inquire about a 150&nbsp;m² residence
                </Button>
              </div>
            </article>

            {/* FULL-FLOOR PANEL */}
            <article id="full-floor" className="rounded-3xl bg-forest text-cream p-8 md:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="eyebrow text-cream/70">Option II</div>
                  <h3 className="mt-2 font-serif text-3xl tracking-tightish">
                    One residence · 300&nbsp;m²
                  </h3>
                </div>
                <div className="text-right">
                  <div className="eyebrow text-cream/70">Price</div>
                  <div className="font-serif text-2xl tabular">{formatUsd(f.fullFloor.priceUsd)}</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-3">
                  <h4 className="font-serif text-xl tracking-tightish">{f.fullFloor.name}</h4>
                  <StatusBadge status={f.fullFloor.status} className="bg-cream/15 text-cream border-cream/30" />
                </div>
                <div className="mt-1 text-sm text-cream/80 tabular">
                  {f.fullFloor.beds}&nbsp;bed · {f.fullFloor.baths}&nbsp;bath · 300&nbsp;m²
                </div>
                <p className="mt-4 text-cream/90 leading-relaxed">{f.fullFloor.shortDescription}</p>
                <ul className="mt-4 text-sm text-cream/80 space-y-1">
                  <li>· {f.fullFloor.balcony}</li>
                  <li>· {f.fullFloor.parking}</li>
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  href="#inquire"
                  variant="primary"
                  className="w-full bg-cream text-ink hover:bg-bone"
                >
                  Inquire about the 300&nbsp;m² full floor
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* SHARED SPECS */}
      <section className="bg-bone py-24 md:py-32">
        <Container>
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-7">
              <div className="eyebrow">Specifications</div>
              <h2 className="mt-3 font-serif text-3xl md:text-5xl tracking-tightish leading-[1.05] text-pretty">
                Shared across half- and full-floor.
              </h2>
              <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-4">
                {f.features.map((feat) => (
                  <li key={feat} className="flex gap-3 text-base">
                    <span aria-hidden="true" className="text-forestDeep mt-1">
                      ◇
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="md:col-span-4 md:col-start-9">
              <div className="rounded-3xl border border-ink/15 p-8 bg-cream">
                <div className="eyebrow">At a glance</div>
                <dl className="mt-5 space-y-4 text-sm">
                  <Row
                    label="Floor"
                    value={`Floor ${f.number} (${
                      f.number === 3 ? "top / penthouse" : f.number === 1 ? "entry" : "mid"
                    })`}
                  />
                  <Row label="Half-floor" value={`150 m² · two residences (A & B)`} />
                  <Row label="Full-floor" value={`300 m² · one residence`} />
                  <Row label="Ceiling" value="3.00 m clear" />
                  <Row label="Loggia" value={`${f.units[0].balcony.split(",")[1]?.trim() ?? "20–24 m²"} per residence`} />
                  <Row label="Status" value={floorStatusSummary(f)} />
                </dl>
                <div className="mt-8">
                  <Button href="#inquire" variant="primary" className="w-full">
                    Inquire about Floor&nbsp;{f.number}
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* FLOOR PLANS */}
      <section className="py-24">
        <Container>
          <div className="eyebrow mb-3">Floor plans</div>
          <h2 className="font-serif text-3xl md:text-4xl tracking-tightish mb-6 text-pretty">
            Plan & orientation — both layouts.
          </h2>

          {/* Drag-to-compare instruction strip */}
          <div className="flex items-center gap-3 mb-6 text-sm text-graphite">
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              aria-hidden="true"
              className="text-forestDeep shrink-0"
            >
              <path
                d="M6 4 L2 7 L6 10 M14 4 L18 7 L14 10 M2 7 H18"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p>
              Drag the handle to compare — <strong>150&nbsp;m² split</strong>{" "}
              <span aria-hidden="true">↔</span>{" "}
              <strong>300&nbsp;m² full-floor</strong>.
            </p>
          </div>

          {/* COMPARISON SLIDER */}
          <ComparisonSlider
            beforeSrc={f.floorPlanHalf}
            afterSrc={f.floorPlanFull}
            beforeAlt={`${f.label} — floor plan, two-residence split (150 m² each)`}
            afterAlt={`${f.label} — floor plan, full-floor residence (300 m²)`}
            beforeLabel="150 m² · split"
            afterLabel="300 m² · full"
            aspectClassName="aspect-[4/3]"
            initial={50}
          />

          {/* Existing two static floor plans — kept underneath for now */}
          <div className="mt-12 md:mt-16">
            <div className="eyebrow mb-3">Side-by-side reference</div>
            <div className="grid md:grid-cols-2 gap-6 md:gap-10">
              <div>
                <div className="eyebrow mb-3">150&nbsp;m² × 2 — Half-floor split</div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream border border-ink/10">
                  {/* TODO: replace with real floor plan asset (half-floor split) */}
                  <Image
                    src={f.floorPlanHalf}
                    alt={`${f.label} — floor plan, two-residence split`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-6 md:p-10"
                  />
                </div>
              </div>
              <div>
                <div className="eyebrow mb-3">300&nbsp;m² — Full-floor</div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream border border-ink/10">
                  {/* TODO: replace with real floor plan asset (full-floor) */}
                  <Image
                    src={f.floorPlanFull}
                    alt={`${f.label} — floor plan, full-floor residence`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-6 md:p-10"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INQUIRY */}
      <section id="inquire" className="py-24 md:py-32">
        <Container size="narrow">
          <Reveal>
            <div className="eyebrow">Register interest</div>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl tracking-tightish leading-[1.05] text-pretty">
              Inquire about <em>{f.label}</em>.
            </h2>
            <p className="mt-4 text-graphite max-w-prose2">
              Tell us whether you’re interested in a 150&nbsp;m² half-floor residence or the
              300&nbsp;m² full-floor option. We respond personally, within 24&nbsp;hours.
            </p>
            <div className="mt-10">
              <InquiryForm defaultUnit={f.slug} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* NEXT */}
      <section className="border-t border-ink/10 py-16">
        <Container>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="eyebrow">{isLast ? "Back to the first floor" : "Next floor"}</div>
              <Link
                href={`/residences/${next.slug}`}
                className="mt-2 inline-block font-serif text-3xl md:text-4xl tracking-tightish link-quiet"
              >
                {next.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <Link href="/residences" className="link-quiet text-sm">
              All floors
            </Link>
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

function floorStatusSummary(f: {
  units: { code: string; status: string }[];
  fullFloor: { status: string };
}): string {
  const a = `${f.units[0].code}:${f.units[0].status}`;
  const b = `${f.units[1].code}:${f.units[1].status}`;
  return `${a} · ${b} · Full:${f.fullFloor.status}`;
}
