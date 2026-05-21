import { cn } from "@/lib/cn";
import type { Status } from "@/data/residences";

const map: Record<Status, { label: string; cls: string; dot: string }> = {
  Available: { label: "Available", cls: "bg-teal/15 text-tealDeep border-tealDeep/30", dot: "bg-tealDeep" },
  Reserved: { label: "Reserved", cls: "bg-ochre/20 text-ochreDeep border-ochreDeep/30", dot: "bg-ochreDeep" },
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
