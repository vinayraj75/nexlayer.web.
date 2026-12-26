"use client";

import { Avatar } from "@/components/leadership/Avatar";
import { cn } from "@/lib/cn";
import { ceo, departmentLeads, type TeamMember } from "@/data/team";

type Props = { onSelect: (id: string) => void };

function Node({
  member,
  onSelect,
  featured,
}: {
  member: TeamMember;
  onSelect: (id: string) => void;
  featured?: boolean;
}) {
  return (
    <a
      href={`#${member.id}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(member.id);
      }}
      aria-label={`View profile of ${member.name}, ${member.designation}`}
      data-tone={featured ? "dark" : undefined}
      className={cn(
        "group relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 lg:flex-col lg:items-center lg:gap-3 lg:p-6 lg:text-center",
        featured
          ? "border-ink-600 bg-ink-950 text-white shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] hover:border-silver-200 lg:max-w-sm"
          : "border-line bg-card hover:-translate-y-0.5 hover:border-fg hover:bg-white",
      )}
    >
      <Avatar member={member} size="sm" />
      <span className="min-w-0">
        <span className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-subtle">
          {member.department}
        </span>
        <span className="mt-1.5 block text-base font-semibold leading-snug tracking-tight">{member.name}</span>
        <span className={cn("mt-1 block text-sm leading-snug", featured ? "text-silver-200" : "text-muted")}>
          {member.shortTitle}
        </span>
      </span>
    </a>
  );
}

/**
 * Interactive organisation chart.
 * Desktop: CEO centred on top, four department leads below, joined by connector lines.
 * Mobile: vertical tree with a left rail — no horizontal overflow.
 */
export function OrgChart({ onSelect }: Props) {
  return (
    <div role="group" aria-label="NexLayer organisation chart">
      <div className="lg:flex lg:justify-center">
        <Node member={ceo} onSelect={onSelect} featured />
      </div>

      {/* trunk from CEO (desktop) */}
      <div aria-hidden className="mx-auto hidden h-10 w-px bg-line-strong lg:block" />

      <ul className="relative ml-6 space-y-4 border-l border-line-strong pb-1 pl-6 pt-4 lg:ml-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:space-y-0 lg:border-0 lg:p-0">
        {departmentLeads.map((m, i) => {
          const first = i === 0;
          const last = i === departmentLeads.length - 1;
          return (
            <li key={m.id} className="relative lg:pt-10">
              {/* mobile: elbow from the rail to the card */}
              <span aria-hidden className="absolute -left-6 top-1/2 h-px w-6 bg-line-strong lg:hidden" />
              {/* desktop: vertical stub + horizontal bar segments */}
              <span aria-hidden className="absolute left-1/2 top-0 hidden h-10 w-px bg-line-strong lg:block" />
              {!first ? (
                <span
                  aria-hidden
                  className="absolute left-[-0.75rem] top-0 hidden h-px w-[calc(50%+0.75rem)] bg-line-strong lg:block"
                />
              ) : null}
              {!last ? (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-0 hidden h-px w-[calc(50%+0.75rem)] bg-line-strong lg:block"
                />
              ) : null}
              <Node member={m} onSelect={onSelect} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
