import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import type { Project } from "@/data/projects";

/** Visual panel: real image when supplied, otherwise a neutral branded panel. */
export function ProjectVisual({ project }: { project: Project }) {
  const image = project.images?.[0];
  if (image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-900">
        <Image
          src={image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      data-tone="dark"
      className="grain beam relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-ink-900"
    >
      <LogoMark tone="silver" className="w-1/2 opacity-30" />
      <span className="absolute bottom-3 left-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-subtle">
        {project.category}
      </span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const showNotice = project.isPlaceholder && siteConfig.showPlaceholderNotices;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-card p-3 transition-colors hover:border-line-strong">
      <ProjectVisual project={project} />
      <div className="flex flex-1 flex-col p-4 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="outline">{project.category}</Badge>
          <Badge>{project.status}</Badge>
          {showNotice ? <Badge tone="notice">Placeholder</Badge> : null}
        </div>
        <h3 className="h-card mt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.intro}</p>

        {project.technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <li key={t} className="rounded-md border border-line px-2 py-1 font-mono text-[0.7rem] text-muted">
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="relative z-10 mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              Live demo <ArrowUpRight aria-hidden className="size-4" />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              Source code <ArrowUpRight aria-hidden className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
