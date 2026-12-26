/**
 * Technology expertise — edit this single file to change what the site shows.
 * Only list technologies the company actually uses or has verified capability in.
 */
export type TechCategory = { title: string; items: string[] };

export const technologies: TechCategory[] = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "TypeScript", "C"] },
  { title: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "FastAPI", "REST APIs"] },
  {
    title: "AI & Data",
    items: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Data Science"],
  },
  { title: "Database & Cloud", items: ["Supabase", "SQL", "Cloud Technologies"] },
];
