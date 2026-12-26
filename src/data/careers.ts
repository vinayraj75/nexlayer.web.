/**
 * CAREERS — add real, approved openings here. While this array is empty the
 * Careers page shows an honest "no open positions listed" state with a way to
 * register interest. Do not invent roles, salaries, or benefits.
 */
export type Opening = {
  slug: string;
  title: string;
  department: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  location: string;
  summary: string;
};

export const openings: Opening[] = [];

export const areasOfInterest = [
  "Software & web development",
  "AI & machine learning",
  "Automation & integrations",
  "UI/UX & creative design",
  "Digital marketing & media",
  "Operations & administration",
] as const;
