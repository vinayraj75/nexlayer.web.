import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectVisual } from "@/components/projects/ProjectCard";
import { CTASection } from "@/components/shared/CTASection";
import { Badge, PlaceholderNotice } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  return {
    title: project.title,
    description: project.intro,
    alternates: { canonical: `/projects/${project.slug}` },
    robots: project.isPlaceholder ? { index: false, follow: false } : undefined,
  };
}

const label = "font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle";

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const extraImages = (project.images ?? []).slice(1);

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} description={project.intro} />

      <Section tone="light" labelledBy="project-overview">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="space-y-12">
            {project.isPlaceholder && siteConfig.showPlaceholderNotices ? (
              <PlaceholderNotice>
                This is a placeholder project that only shows the layout. Replace it in{" "}
                <code className="font-mono text-[0.8rem]">src/data/projects.ts</code>.
              </PlaceholderNotice>
            ) : null}

            <div>
              <h2 id="project-overview" className={label}>
                The problem
              </h2>
              <p className="lead mt-4">{project.problem}</p>
            </div>
            <div>
              <h2 className={label}>The solution</h2>
              <p className="lead mt-4">{project.solution}</p>
            </div>
            <div>
              <h2 className={label}>Features</h2>
              <ul className="mt-5 space-y-3.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-steel-400" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {extraImages.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {extraImages.map((src) => (
                  <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-900">
                    <Image src={src} alt={`${project.title} screenshot`} fill sizes="50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
            <ProjectVisual project={project} />
            <dl className="space-y-6">
              <div>
                <dt className={label}>Status</dt>
                <dd className="mt-2">
                  <Badge>{project.status}</Badge>
                </dd>
              </div>
              <div>
                <dt className={label}>Technology stack</dt>
                <dd className="mt-3">
                  {project.technologies.length > 0 ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <li key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-sm text-subtle">To be confirmed.</span>
                  )}
                </dd>
              </div>
              {project.liveUrl || project.githubUrl ? (
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                      Live demo <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      Source code <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </dl>
            <Link href="/projects" className="link-arrow text-sm">
              <ArrowLeft aria-hidden className="size-4" />
              All projects
            </Link>
          </aside>
        </Container>
      </Section>

      <CTASection title="Want something like this?" description="Tell us about your idea and we'll explore it together." cta="Start a Project" />
    </>
  );
}
