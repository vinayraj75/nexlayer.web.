"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { OrgChart } from "@/components/leadership/OrgChart";
import { ProfileCard } from "@/components/leadership/ProfileCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { allMembers, ceo, departmentLeads, partners } from "@/data/team";

/**
 * Holds the shared "which profile is open" state so that the org chart,
 * the leadership profiles and deep links (/leadership#donka-akhilnadh) all work together.
 */
export function LeadershipExplorer() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set([ceo.id]));

  const toggle = useCallback((id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const reveal = useCallback(
    (id: string, updateHash = true) => {
      setOpen((prev) => new Set(prev).add(id));
      // wait a tick so the expanded layout is in place before scrolling
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        el.focus({ preventScroll: true });
        if (updateHash) window.history.replaceState(null, "", `#${id}`);
      }, 60);
    },
    [reduce],
  );

  // Deep links: open and scroll to the profile named in the URL hash
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (id && allMembers.some((m) => m.id === id)) reveal(id, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [reveal]);

  return (
    <>
      {/* Organisation chart */}
      <Section tone="light" labelledBy="chart-title">
        <Container>
          <SectionHeading
            id="chart-title"
            eyebrow="Organisation"
            title="How NexLayer is led."
            description="Five leaders across four departments. Select anyone to jump to their profile."
          />
          <div className="mt-14">
            <OrgChart onSelect={reveal} />
          </div>
          <p className="mt-10 text-sm text-subtle">
            Our partners and extended team are listed separately{" "}
            <a href="#partners" className="font-semibold text-fg underline underline-offset-4">
              below
            </a>
            .
          </p>
        </Container>
      </Section>

      {/* Official leadership profiles */}
      <Section tone="dark" grain beam labelledBy="leadership-profiles-title">
        <Container>
          <SectionHeading
            id="leadership-profiles-title"
            eyebrow="Official leadership"
            title="The leadership team."
            description="The five people who set NexLayer's direction and run its departments."
          />
          <div className="mt-14 space-y-6">
            <Reveal>
              <ProfileCard member={ceo} expanded={open.has(ceo.id)} onToggle={toggle} variant="ceo" />
            </Reveal>
            <div className="grid items-start gap-6 md:grid-cols-2">
              {departmentLeads.map((m, i) => (
                <Reveal key={m.id} delay={(i % 2) * 0.06}>
                  <ProfileCard member={m} expanded={open.has(m.id)} onToggle={toggle} variant="lead" />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Partners & extended team */}
      <Section tone="mist" id="partners" labelledBy="partners-title">
        <Container>
          <SectionHeading
            id="partners-title"
            eyebrow="Extended team"
            title="Our Partners & Extended Team"
            description="Dedicated contributors supporting our creative, media, and technical initiatives."
          />
          <p className="mt-4 max-w-2xl text-sm text-subtle">
            These contributors work alongside the leadership team. They are not part of the
            five-member leadership hierarchy.
          </p>
          <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
            {partners.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.06}>
                <ProfileCard member={m} expanded={open.has(m.id)} onToggle={toggle} variant="partner" />
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-sm text-muted">
            Interested in contributing?{" "}
            <Link href="/careers" className="font-semibold text-fg underline underline-offset-4">
              See how to join NexLayer
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
