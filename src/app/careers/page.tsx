import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areasOfInterest, openings } from "@/data/careers";
import { coreValues } from "@/data/process";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join NexLayer. See open roles or tell us about the work you'd like to do.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Help build the next layer."
        description="We're building a team that cares about craft, learning, and shipping real software. Here's how to get involved."
      />

      <Section tone="light" labelledBy="openings-title">
        <Container>
          <SectionHeading id="openings-title" eyebrow="Open positions" title="Current openings." />
          {openings.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-line-strong p-8 sm:p-12">
              <p className="h-card">No open positions are listed right now.</p>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">
                We&apos;re always interested in hearing from people who share our values. Register your
                interest below and tell us what you&apos;d like to work on.
              </p>
            </div>
          ) : (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {openings.map((o) => (
                <li key={o.slug} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <h3 className="h-card">{o.title}</h3>
                    <p className="mt-1 text-sm text-muted">{o.summary}</p>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                    {o.department} · {o.type} · {o.location}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      <Section tone="mist" labelledBy="culture-title">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <SectionHeading
              id="culture-title"
              eyebrow="How we work"
              title="Values we hire for."
              description="We look for curiosity, ownership, and a habit of finishing what you start."
            />
            <ul className="mt-8 space-y-3">
              {coreValues.map((v) => (
                <li key={v.title} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-steel-400" />
                  <span>
                    <strong className="font-semibold">{v.title}.</strong>{" "}
                    <span className="text-muted">{v.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
              Areas of interest
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {areasOfInterest.map((a) => (
                <li key={a} className="rounded-full border border-line-strong bg-card px-4 py-2 text-sm font-medium">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <Section tone="light" id="apply" labelledBy="interest-title">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="interest-title"
            eyebrow="Register interest"
            title="Tell us about yourself."
            description="Share your background, what you enjoy building, and a link to your work if you have one."
          />
          <EnquiryForm
            defaultTopic="Careers"
            lockTopic
            submitLabel="Register interest"
            messageLabel="About you"
            messagePlaceholder="Your background, skills, and the kind of role you're looking for."
          />
        </Container>
      </Section>
    </>
  );
}
