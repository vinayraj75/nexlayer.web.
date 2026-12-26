import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI & machine learning, generative AI, custom software, web and mobile development, automation, cloud, APIs, UI/UX design, and technology consulting from NexLayer.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Software, intelligence, and automation — end to end."
        description="From the first idea to a deployed product, NexLayer covers the engineering, design, and intelligence your project needs."
      />

      {/* Jump links */}
      <nav
        data-tone="light"
        aria-label="Services on this page"
        className="sticky top-[4.5rem] z-30 border-b border-line bg-white/90 backdrop-blur-lg"
      >
        <Container>
          <ul className="flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {services.map((s) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  className="block rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-card-hover hover:text-fg"
                >
                  {s.pageTitle ?? s.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {services.map((s, i) => {
        const Icon = getIcon(s.icon);
        const tone = i % 2 === 0 ? "light" : "mist";
        return (
          <Section key={s.slug} id={s.slug} tone={tone} className="py-16 sm:py-24" labelledBy={`${s.slug}-title`}>
            <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-card">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-sm text-subtle">{`0${i + 1}`.slice(-2)}</span>
                </div>
                <h2 id={`${s.slug}-title`} className="h-section mt-6">
                  {s.pageTitle ?? s.title}
                </h2>
                <p className="lead mt-5 text-muted">{s.description}</p>
                <Link
                  href={`/contact?topic=Project+enquiry&ref=${encodeURIComponent(s.pageTitle ?? s.title)}`}
                  className="btn btn-primary mt-8"
                >
                  {s.cta}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Reveal>

              <Reveal delay={0.08} className="space-y-8">
                <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
                  <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                    The business problem
                  </h3>
                  <p className="mt-3 leading-relaxed">{s.problem}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                    Possible solution approach
                  </h3>
                  <ol className="mt-5 space-y-4">
                    {s.approach.map((step, n) => (
                      <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 text-[0.97rem] leading-relaxed">
                        <span className="font-mono text-sm text-subtle">{n + 1}.</span>
                        <span className="text-muted">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </Container>
          </Section>
        );
      })}

      <Section tone="light" className="py-12 sm:py-14">
        <Container>
          <p className="max-w-3xl text-sm leading-relaxed text-subtle">
            Every project is different. We agree on scope, priorities, and measurable goals with you
            at the start instead of promising results in advance.
          </p>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
