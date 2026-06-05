export function SectionEyebrow({ index, label }: { index?: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      {index && <span className="eyebrow text-ink/70">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-8 bg-ink/30" />}
      <span className="eyebrow">{label}</span>
    </div>
  );
}
