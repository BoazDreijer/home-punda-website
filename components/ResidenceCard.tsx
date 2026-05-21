import Image from "next/image";
import Link from "next/link";
import type { Residence } from "@/data/residences";
import { formatUsd } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/cn";

const accentBg: Record<Residence["accent"], string> = {
  coral: "bg-coral/15",
  ochre: "bg-ochre/15",
  teal: "bg-teal/15",
  sky: "bg-sky/15"
};

export function ResidenceCard({ r }: { r: Residence }) {
  return (
    <Link
      href={`/residences/${r.slug}`}
      className="group block focus-visible:outline-tealDeep"
      aria-label={`${r.name} — ${r.status}`}
    >
      <div className={cn("relative aspect-[4/5] arch overflow-hidden", accentBg[r.accent])}>
        <Image
          src={r.gallery[0]}
          alt={`${r.name} — interior preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease group-hover:scale-[1.04]"
        />
        <div className="absolute top-4 left-4">
          <StatusBadge status={r.status} className="bg-cream/80 backdrop-blur" />
        </div>
        <div className="absolute bottom-4 right-4 rounded-full bg-cream/90 backdrop-blur px-3 py-1 text-[11px] tracking-widest uppercase">
          Floor {r.floor}
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-serif text-xl tracking-tightish">{r.name}</h3>
          <div className="mt-1 text-sm text-mist">
            {r.beds} bed · {r.baths} bath · {r.sizeSqm} m²
          </div>
        </div>
        <div className="text-right">
          <div className="eyebrow">From</div>
          <div className="font-serif text-lg">{formatUsd(r.priceUsd)}</div>
        </div>
      </div>
    </Link>
  );
}
