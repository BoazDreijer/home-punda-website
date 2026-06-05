import Image from "next/image";
import Link from "next/link";
import type { Floor } from "@/data/residences";
import { formatUsd } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

export function FloorCard({ floor }: { floor: Floor }) {
  const halfFrom = Math.min(...floor.units.map((u) => u.priceUsd));
  return (
    <Link
      href={`/residences/${floor.slug}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forestDeep"
      aria-label={`${floor.label} — view residence options`}
    >
      <div className="relative aspect-[4/5] arch overflow-hidden bg-sand">
        <Image
          src={floor.gallery[0]}
          alt={`${floor.label} — interior preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease group-hover:scale-[1.04]"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] tracking-widest uppercase bg-cream/85 backdrop-blur">
            Floor&nbsp;{floor.number}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {floor.units.map((u) => (
            <span
              key={u.code}
              className="inline-flex items-center gap-2 rounded-full bg-cream/85 backdrop-blur px-3 py-1 text-[11px] tracking-widest uppercase"
            >
              <Dot status={u.status} />
              {u.code} · {u.status}
            </span>
          ))}
          <span className="inline-flex items-center gap-2 rounded-full bg-cream/85 backdrop-blur px-3 py-1 text-[11px] tracking-widest uppercase">
            <Dot status={floor.fullFloor.status} />
            Full · {floor.fullFloor.status}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <div className="eyebrow">Floor {String(floor.number).padStart(2, "0")}</div>
          <h3 className="mt-1 font-serif text-2xl tracking-tightish">{floor.label}</h3>
          <div className="mt-2 text-sm text-mist tabular">
            150&nbsp;m² half-floor · or · 300&nbsp;m² full-floor
          </div>
        </div>
        <div className="text-right">
          <div className="eyebrow">From</div>
          <div className="font-serif text-lg tabular">{formatUsd(halfFrom)}</div>
        </div>
      </div>
    </Link>
  );
}

function Dot({ status }: { status: "Available" | "Reserved" | "Sold" }) {
  const cls =
    status === "Available" ? "bg-forest" : status === "Reserved" ? "bg-ochre-fallback" : "bg-graphite";
  // ochre is retired; "Reserved" uses graphite-tinted dot since the StatusBadge handles colour-coding.
  const safeCls = status === "Reserved" ? "bg-graphite/60" : cls;
  return <span className={`h-1.5 w-1.5 rounded-full ${safeCls}`} aria-hidden="true" />;
}

// Re-export StatusBadge so consumers can import it from the same file when listing units.
export { StatusBadge };
