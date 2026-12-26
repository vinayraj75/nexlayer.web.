import Image from "next/image";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/data/team";

const sizes = {
  sm: "size-14 rounded-xl text-lg",
  md: "size-20 rounded-2xl text-2xl",
  lg: "size-28 rounded-2xl text-3xl",
  xl: "size-36 rounded-3xl text-4xl sm:size-44",
} as const;

/**
 * Portrait or neutral initials medallion. Real photos are never invented:
 * until an approved image path is set in src/data/team.ts, initials are shown.
 */
export function Avatar({
  member,
  size = "md",
  className,
}: {
  member: Pick<TeamMember, "name" | "initials" | "photo">;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <div
      data-tone="dark"
      className={cn(
        "relative isolate shrink-0 overflow-hidden bg-gradient-to-br from-white/60 via-white/10 to-white/40 p-px",
        sizes[size],
        className,
      )}
    >
      <div
        className={cn(
          "relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink-700 to-ink-950",
          sizes[size].split(" ").find((c) => c.startsWith("rounded")),
        )}
      >
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="(min-width: 640px) 11rem, 9rem"
            className="object-cover"
          />
        ) : (
          <>
            <span aria-hidden className="font-semibold tracking-tight text-silver">
              {member.initials}
            </span>
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.09] to-transparent"
            />
          </>
        )}
      </div>
    </div>
  );
}
