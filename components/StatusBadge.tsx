import { cn } from "@/lib/cn";
import type { Status } from "@/data/residences";

const map: Record<Status, { label: string; cls: string; dot: string }> = {
  Available: { label: "Available", cls: "bg-forest/10 text-forestDeep border-forestDeep/30", dot: "bg-forest" },
  Reserved: { label: "Reserved", cls: "bg-cream text-graphite border-ink/30", dot: "bg-graphite" },
  Sold: { label: "Sold", cls: "bg-ink/10 text-graphite border-ink/30", dot: "bg-graphite" }
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const m = map[status];
  return (
    <span className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] tracking-widest uppercase", m.cls, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", m.dot)} />
      {m.label}
    </span>
  );
}
