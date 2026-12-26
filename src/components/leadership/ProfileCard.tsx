"use client";

import { ChevronDown } from "lucide-react";
import { Avatar } from "@/components/leadership/Avatar";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/data/team";

type Props = {
  member: TeamMember;
  expanded: boolean;
  onToggle: (id: string) => void;
  variant: "ceo" | "lead" | "partner";
};

const label = "font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-subtle";

/** Expandable member profile. The same component serves the CEO, department leads and partners. */
export function ProfileCard({ member, expanded, onToggle, variant }: Props) {
  const detailsId = `${member.id}-details`;
  const isPartner = variant === "partner";
  const isCeo = variant === "ceo";
  const toggleLabel = isPartner
    ? expanded
      ? "Hide contribution"
      : "View contribution"
    : expanded
      ? "Hide responsibilities"
      : "View responsibilities";

  const details = (
    <div
      id={detailsId}
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-out",
        expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="overflow-hidden" inert={!expanded}>
        <div className={cn("grid gap-8 pt-6", isCeo && "lg:grid-cols-2")}>
          <div>
            <h4 className={label}>{isPartner ? "Contribution" : "Responsibilities"}</h4>
            <ul className="mt-4 space-y-3">
              {member.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-steel-300" />
                  <span className="text-muted">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          {member.skills && member.skills.length > 0 ? (
            <div>
              <h4 className={label}>Skills</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {member.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line-strong px-3 py-1.5 text-[0.82rem] font-medium"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  const toggle = (
    <button
      type="button"
      onClick={() => onToggle(member.id)}
      aria-expanded={expanded}
      aria-controls={detailsId}
      className="link-arrow group mt-6 cursor-pointer text-sm"
    >
      {toggleLabel}
      <ChevronDown
        aria-hidden
        className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")}
      />
    </button>
  );

  if (isCeo) {
    return (
      <article
        id={member.id}
        tabIndex={-1}
        aria-labelledby={`${member.id}-name`}
        className="rounded-3xl border border-line-strong bg-card p-6 outline-none sm:p-10 lg:p-12"
      >
        <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
          <Avatar member={member} size="xl" />
          <div>
            <p className={label}>{member.department}</p>
            <h3 id={`${member.id}-name`} className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {member.name}
            </h3>
            <p className="mt-3 text-lg text-silver-100">{member.designation}</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">{member.bio}</p>
            {toggle}
          </div>
        </div>
        {details}
      </article>
    );
  }

  return (
    <article
      id={member.id}
      tabIndex={-1}
      aria-labelledby={`${member.id}-name`}
      className="rounded-2xl border border-line bg-card p-6 outline-none transition-colors hover:border-line-strong sm:p-7"
    >
      <div className="flex items-start gap-5">
        <Avatar member={member} size={isPartner ? "sm" : "md"} />
        <div className="min-w-0">
          <p className={label}>{member.department}</p>
          <h3 id={`${member.id}-name`} className="mt-2 text-xl font-semibold leading-snug tracking-tight">
            {member.name}
          </h3>
          <p className="mt-1 text-sm text-silver-100">{member.designation}</p>
        </div>
      </div>
      <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">{member.bio}</p>
      {toggle}
      {details}
    </article>
  );
}
