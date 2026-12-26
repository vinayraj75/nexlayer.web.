/**
 * PROJECTS — edit this file to publish real work.
 *
 * ⚠️  The three entries below are clearly labelled PLACEHOLDERS (isPlaceholder: true).
 *     They exist only to show the layout. Replace them with verified NexLayer projects,
 *     or delete them. Never publish client work, results, or logos that are not real.
 *     Placeholder pages are marked noindex and excluded from the sitemap automatically.
 */

export type ProjectStatus = "Planned" | "In Progress" | "Completed";

export type Project = {
  slug: string;
  title: string;
  category: string;
  intro: string;
  problem: string;
  solution: string;
  /** Leave empty until verified. */
  technologies: string[];
  features: string[];
  status: ProjectStatus;
  /** Optional project images (paths under /public). */
  images?: string[];
  liveUrl?: string;
  githubUrl?: string;
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "sample-web-application",
    title: "Sample Project — Web Application",
    category: "Web Application",
    intro: "Placeholder entry. Replace with a real NexLayer web application project.",
    problem: "Describe the real problem this project addressed.",
    solution: "Describe the solution that was actually built and delivered.",
    technologies: [],
    features: ["Feature one (to be added)", "Feature two (to be added)"],
    status: "Planned",
    isPlaceholder: true,
  },
  {
    slug: "sample-ai-solution",
    title: "Sample Project — AI Solution",
    category: "Artificial Intelligence",
    intro: "Placeholder entry. Replace with a real NexLayer AI or machine learning project.",
    problem: "Describe the real problem this project addressed.",
    solution: "Describe the solution that was actually built and delivered.",
    technologies: [],
    features: ["Feature one (to be added)", "Feature two (to be added)"],
    status: "Planned",
    isPlaceholder: true,
  },
  {
    slug: "sample-automation-system",
    title: "Sample Project — Automation System",
    category: "Automation",
    intro: "Placeholder entry. Replace with a real NexLayer automation project.",
    problem: "Describe the real problem this project addressed.",
    solution: "Describe the solution that was actually built and delivered.",
    technologies: [],
    features: ["Feature one (to be added)", "Feature two (to be added)"],
    status: "Planned",
    isPlaceholder: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
