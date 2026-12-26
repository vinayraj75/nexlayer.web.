import { cn } from "@/lib/cn";

type Props = {
  tone?: "dark" | "light" | "mist";
  id?: string;
  className?: string;
  /** Adds the fine metallic grain used behind the logo. */
  grain?: boolean;
  /** Adds the soft diagonal light beam. */
  beam?: boolean;
  children: React.ReactNode;
  as?: "section" | "div";
  labelledBy?: string;
};

export function Section({
  tone = "dark",
  id,
  className,
  grain,
  beam,
  children,
  as: Tag = "section",
  labelledBy,
}: Props) {
  return (
    <Tag
      id={id}
      data-tone={tone}
      aria-labelledby={labelledBy}
      className={cn(
        "relative isolate overflow-hidden bg-surface py-20 text-fg sm:py-28",
        grain && "grain",
        beam && "beam",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
