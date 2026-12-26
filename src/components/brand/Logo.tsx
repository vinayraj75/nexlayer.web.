import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

type Props = {
  /** "horizontal" = mark + name (header). "lockup" = stacked official lockup (footer, hero). */
  variant?: "horizontal" | "lockup";
  tone?: "silver" | "ink";
  className?: string;
};

export function Logo({ variant = "horizontal", tone = "silver", className }: Props) {
  if (variant === "lockup") {
    return (
      <div className={cn("flex flex-col items-start gap-4", className)}>
        <LogoMark tone={tone} className="w-40 sm:w-48" />
        <div>
          <p
            className={cn(
              "text-xl font-medium tracking-tight sm:text-2xl",
              tone === "silver" ? "text-silver" : "text-ink-900",
            )}
          >
            {siteConfig.legalName}
          </p>
          {siteConfig.logoSubline ? (
            <p
              className={cn(
                "mt-2 font-light uppercase tracking-[0.6em] text-xs",
                tone === "silver" ? "text-steel-300" : "text-steel-400",
              )}
            >
              {siteConfig.logoSubline}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark tone={tone} className="w-[3.1rem]" />
      <span
        className={cn(
          "text-[1.35rem] font-semibold leading-none tracking-[-0.03em]",
          tone === "silver" ? "text-silver" : "text-ink-900",
        )}
      >
        {siteConfig.name}
      </span>
    </span>
  );
}
