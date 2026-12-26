import type { Metadata } from "next";
import { LeadershipPreview } from "@/components/home/LeadershipPreview";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { coreValues } from "@/data/process";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NexLayer Private Limited is a technology company focused on building intelligent digital products, custom software, and modern technology solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A technology company built on practical intelligence."
        description="NexLayer Private Limited is a technology company focused on building intelligent digital products, custom software, and modern technology solutions."
      >
        <ButtonLink href="/contact" metal arrow>
          Work with us
        </ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          Our services
        </ButtonLink>
      </PageHero>

      <Section tone="light" labelledBy="overview-title">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <SectionHeading id="overview-title" eyebrow="Company overview" title="What NexLayer is." />
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              NexLayer Private Limited is a technology company focused on building intelligent
              digital products, custom software, and modern technology solutions.
            </p>
            <p>
              We work across software engineering, artificial intelligence, automation, and cloud
              solutions — helping businesses and individuals turn ideas into dependable digital
              products.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="dark" grain beam labelledBy="mission-title">
        <Container>
          <h2 id="mission-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-2">
            {[
              {
                label: "Our mission",
                text: "To empower businesses and individuals through innovative software, artificial intelligence, and automation.",
              },
              {
                label: "Our vision",
                text: "To become a globally recognized technology company by building meaningful, scalable, and intelligent digital products.",
              },
            ].map((b, i) => (
              <Reveal key={b.label} delay={i * 0.08} className="bg-ink-950">
                <div className="h-full p-8 sm:p-12">
                  <Eyebrow>{b.label}</Eyebrow>
                  <p className="text-2xl font-medium leading-snug tracking-tight text-silver sm:text-3xl">
                    {b.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light" labelledBy="values-title">
        <Container>
          <SectionHeading
            id="values-title"
            eyebrow="Core values"
            title="The values we work by."
            description="Five commitments that guide how we build, communicate, and grow."
          />
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.05}>
                  <div className="hairline" aria-hidden />
                  <p className="mt-6 font-mono text-sm text-subtle">{`0${i + 1}`}</p>
                  <h3 className="h-card mt-3">{v.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{v.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="mist" labelledBy="approach-title">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <Eyebrow>Our approach</Eyebrow>
            <h2 id="approach-title" className="h-section">
              Understand first. Then build.
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              We start by understanding the problem before choosing the technology. We build in
              small, testable steps, communicate openly as the work progresses, and favour
              solutions that can be maintained and extended over ones that are merely clever.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Eyebrow>Technology philosophy</Eyebrow>
            <h2 className="h-section">Technology should serve people.</h2>
            <p className="mt-6 leading-relaxed text-muted">
              We choose tools for what they let our customers do, not because they are fashionable,
              and we invest in fundamentals: clean architecture, security, accessibility, and
              performance. Artificial intelligence is a capability, not a destination — we apply it
              where it genuinely improves a product or a process.
            </p>
          </Reveal>
        </Container>
      </Section>

      <LeadershipPreview />
      <CTASection />
    </>
  );
}
