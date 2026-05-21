import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-sm tracking-wide transition-all duration-300 ease focus-visible:outline-tealDeep";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-cream hover:bg-graphite",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink/5"
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type,
  onClick
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const cls = cn(base, styles[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
        <Arrow />
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={cls}>
      {children}
      <Arrow />
    </button>
  );
}

function Arrow() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden className="-mr-1 transition-transform duration-300 group-hover:translate-x-1">
      <path d="M0 5 H14 M10 1 L14 5 L10 9" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}
