import { cn } from "@/lib/cn";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "outline" | "notice";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em]",
        tone === "neutral" && "bg-card-hover text-muted",
        tone === "outline" && "border border-line-strong text-muted",
        tone === "notice" && "border border-warn/50 bg-warn/10 text-warn",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Banner shown on placeholder content so nothing unverified looks real. */
export function PlaceholderNotice({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm leading-relaxed text-fg"
    >
      <strong className="font-semibold text-warn">Placeholder · </strong>
      {children}
    </div>
  );
}
