import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  /** Adds the brushed-silver fill (dark sections only). */
  metal?: boolean;
  arrow?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  metal,
  arrow,
  className,
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "btn",
        variant === "primary" ? "btn-primary" : "btn-secondary",
        variant === "primary" && metal && "metal-fill",
        size === "lg" && "btn-lg",
        size === "sm" && "btn-sm",
        className,
      )}
    >
      {children}
      {arrow ? <ArrowRight aria-hidden className="size-4" /> : null}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("link-arrow", className)}>
      {children}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}
