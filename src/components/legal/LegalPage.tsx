import { PageHero } from "@/components/layout/PageHero";
import { PlaceholderNotice } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={`Last updated: ${siteConfig.legalLastUpdated}`} />
      <Section tone="light" labelledBy="legal-body">
        <Container className="max-w-3xl">
          {siteConfig.showPlaceholderNotices ? (
            <div className="mb-10">
              <PlaceholderNotice>
                This is a general draft written for the website structure. It has not been reviewed by a
                lawyer. Have it reviewed and adapted to NexLayer&apos;s actual practices and jurisdiction
                before relying on it.
              </PlaceholderNotice>
            </div>
          ) : null}
          <h2 id="legal-body" className="sr-only">
            {title}
          </h2>
          <p className="lead text-muted">{intro}</p>
          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={`legal-${i}`}>
                <h3 id={`legal-${i}`} className="h-card !text-xl">
                  {i + 1}. {s.heading}
                </h3>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
