import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-sm tracking-wide " +
  "transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forestDeep " +
  "disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none";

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
  onClick,
  disabled,
  ariaBusy,
  hideArrow = false
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaBusy?: boolean;
  hideArrow?: boolean;
}) {
  const cls = cn(base, styles[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
        {!hideArrow && <Arrow />}
      </Link>
    );
  }
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      aria-busy={ariaBusy || undefined}
      className={cls}
    >
      {children}
      {!hideArrow && <Arrow />}
    </button>
  );
}

function Arrow() {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      aria-hidden="true"
      className="-mr-1 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M0 5 H14 M10 1 L14 5 L10 9" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}
