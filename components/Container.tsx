import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  size = "default"
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  const max =
    size === "wide" ? "max-w-[1440px]" : size === "narrow" ? "max-w-3xl" : "max-w-[1200px]";
  return <div className={cn("mx-auto px-6 md:px-10", max, className)}>{children}</div>;
}
