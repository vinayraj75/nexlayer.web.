import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CTASection } from "@/components/shared/CTASection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "A portfolio of NexLayer projects: the problem, the solution, and the technology behind each.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const hasPlaceholders = projects.some((p) => p.isPlaceholder);
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="What we've built, and how."
        description="Each project shows the problem, the solution, and the technology behind it."
      />

      <Section tone="light" labelledBy="portfolio-title">
        <Container>
          <h2 id="portfolio-title" className="sr-only">
            Project portfolio
          </h2>
          {hasPlaceholders && siteConfig.showPlaceholderNotices ? (
            <p className="mb-10 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm">
              <strong className="font-semibold">Placeholder content: </strong>
              these entries only demonstrate the layout. Replace them with real NexLayer projects in{" "}
              <code className="font-mono text-[0.8rem]">src/data/projects.ts</code>.
            </p>
          ) : null}
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong p-12 text-center">
              <p className="h-card">Projects are coming soon.</p>
              <p className="mt-2 text-muted">We&apos;ll publish our work here as projects are completed.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>

      <CTASection
        title="Have a project in mind?"
        description="Tell us what you want to build and we'll explore the best way to get there together."
        cta="Start a Project"
      />
    </>
  );
}
