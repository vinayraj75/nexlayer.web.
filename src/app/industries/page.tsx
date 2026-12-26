import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { industries } from "@/data/industries";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How software, AI, and automation can address common challenges in healthcare, education, retail, finance, logistics, enterprise, and startups.",
  alternates: { canonical: "/industries" },
};

const columns = [
  { key: "challenges", label: "Common challenges" },
  { key: "opportunities", label: "Technology opportunities" },
  { key: "solutions", label: "Potential NexLayer solutions" },
] as const;

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology that fits the way your industry works."
        description="Every sector has its own pressures. Here is where software, artificial intelligence, and automation can help."
      />

      <Section tone="light" className="py-10 sm:py-12">
        <Container>
          <p className="max-w-3xl text-sm leading-relaxed text-subtle">
            The industries below describe areas of opportunity. They do not imply existing clients or
            contracts in these sectors.
          </p>
        </Container>
      </Section>

      {industries.map((ind, i) => {
        const Icon = getIcon(ind.icon);
        return (
          <Section
            key={ind.slug}
            id={ind.slug}
            tone={i % 2 === 0 ? "mist" : "light"}
            className="py-16 sm:py-24"
            labelledBy={`${ind.slug}-title`}
          >
            <Container>
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-card">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-sm text-subtle">{`0${i + 1}`}</span>
                </div>
                <h2 id={`${ind.slug}-title`} className="h-section mt-6">
                  {ind.pageTitle ?? ind.title}
                </h2>
                <p className="lead mt-5 max-w-3xl text-muted">{ind.intro}</p>
              </Reveal>

              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {columns.map((col, c) => (
                  <Reveal key={col.key} delay={c * 0.06}>
                    <div className="h-full rounded-2xl border border-line bg-card p-6 sm:p-7">
                      <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                        {col.label}
                      </h3>
                      <ul className="mt-5 space-y-3.5">
                        {ind[col.key].map((item) => (
                          <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed">
                            <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-steel-400" />
                            <span className="text-muted">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Container>
          </Section>
        );
      })}

      <CTASection
        title="Don't see your industry?"
        description="If technology can help your business, we'd like to hear about it. Tell us what you're working on."
        cta="Talk to us"
      />
    </>
  );
}
