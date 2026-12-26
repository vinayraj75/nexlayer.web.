/**
 * LEADERSHIP & TEAM — single source of truth for the /leadership page,
 * the homepage preview, and the interactive organisation chart.
 *
 * Names, spellings and designations follow the company's official brief.
 * Do NOT add skills, qualifications or history that are not verified.
 * To show a real portrait, drop an approved image in /public/team and set `photo`
 * (e.g. photo: "/team/syed-abdul-kalam.jpg"). Until then, neutral initials are shown.
 */

export type TeamMember = {
  /** URL-safe id, also used as the page anchor (/leadership#id). */
  id: string;
  name: string;
  initials: string;
  /** Official designation, exactly as approved. */
  designation: string;
  /** Short label used inside the org chart node. */
  shortTitle: string;
  department: string;
  tier: "leadership" | "partner";
  bio: string;
  /** Responsibilities (leadership) or contribution areas (partners). */
  responsibilities: string[];
  /** Verified skills only. Omit when not supplied. */
  skills?: string[];
  /** Approved portrait path under /public. */
  photo?: string;
};

export const leadership: TeamMember[] = [
  {
    id: "syed-abdul-kalam",
    name: "Syed Abdul Kalam",
    initials: "SK",
    designation: "Founder & CEO (Chief Executive Officer)",
    shortTitle: "Founder & CEO",
    department: "Executive Leadership",
    tier: "leadership",
    bio: "As Founder and CEO, Syed Abdul Kalam sets the vision and direction of NexLayer, leads business strategy and partnerships, and guides the long-term growth of the company.",
    responsibilities: [
      "Defines the company's vision and direction.",
      "Leads business strategy.",
      "Manages partnerships and client relationships.",
      "Makes company-wide strategic decisions.",
      "Identifies business opportunities.",
      "Leads long-term business development.",
      "Guides the overall growth of NexLayer.",
    ],
    skills: [
      "MERN Stack Development",
      "Java",
      "Python",
      "Artificial Intelligence",
      "Automation",
      "Entrepreneurship",
      "Business Management",
    ],
  },
  {
    id: "donka-akhilnadh",
    name: "Donka Akhilnadh",
    initials: "DA",
    designation: "CTO (Chief Technology Officer)",
    shortTitle: "CTO",
    department: "Technology & Engineering",
    tier: "leadership",
    bio: "As Chief Technology Officer, Donka Akhilnadh leads the Technology & Engineering department, guiding software architecture, AI/ML and engineering direction, and the quality, security, and scalability of NexLayer's technology.",
    responsibilities: [
      "Leads the technology department.",
      "Oversees software architecture and engineering direction.",
      "Guides AI/ML and software engineering projects.",
      "Evaluates technologies and technical approaches.",
      "Maintains software quality, security, and scalability standards.",
      "Supports and guides developers.",
      "Encourages technical research and innovation.",
    ],
  },
  {
    id: "chinnam-vinay",
    name: "Chinnam Vinay",
    initials: "CV",
    designation: "Co-Founder & Administration Director",
    shortTitle: "Co-Founder & Administration Director",
    department: "Administration",
    tier: "leadership",
    bio: "As Co-Founder and Administration Director, Chinnam Vinay oversees company administration and coordinates internal departments, supporting planning and the organisational processes that keep NexLayer running smoothly.",
    responsibilities: [
      "Oversees company administration.",
      "Coordinates internal departments and team members.",
      "Manages administrative planning.",
      "Supports internal management and organisational coordination.",
      "Helps maintain administrative processes.",
      "Supports company planning and internal development.",
    ],
  },
  {
    id: "aneesh-ram-aggala",
    name: "Aneesh Ram Aggala",
    initials: "AA",
    designation: "Co-Founder & Operations Director",
    shortTitle: "Co-Founder & Operations Director",
    department: "Operations",
    tier: "leadership",
    bio: "As Co-Founder and Operations Director, Aneesh Ram Aggala oversees day-to-day operational activity, coordinating project execution and workflows between departments.",
    responsibilities: [
      "Oversees daily operational activities.",
      "Coordinates project execution.",
      "Manages internal operational workflows.",
      "Coordinates work between departments.",
      "Monitors project progress and delivery.",
      "Supports task planning and execution.",
      "Helps improve operational efficiency.",
    ],
  },
  {
    id: "inti-devaonyx",
    name: "Inti Devaonyx",
    initials: "ID",
    designation: "Co-Founder & Head of Digital Marketing & Creative",
    shortTitle: "Co-Founder & Head of Digital Marketing & Creative",
    department: "Digital Marketing & Creative",
    tier: "leadership",
    bio: "As Co-Founder and Head of Digital Marketing & Creative, Inti Devaonyx supports NexLayer's digital marketing, branding, and creative direction, including website interfaces, promotional video, and social content.",
    responsibilities: [
      "Supports digital marketing initiatives.",
      "Coordinates company branding and creative direction.",
      "Develops and implements frontend website interfaces.",
      "Supports company website presentation and UI implementation.",
      "Creates company promotional videos and visual content.",
      "Supports video shooting, editing, and production.",
      "Develops social media content.",
      "Maintains visual consistency across company communications.",
    ],
  },
];

export const partners: TeamMember[] = [
  {
    id: "battu-akash",
    name: "Battu Akash",
    initials: "BA",
    designation: "Media & Support Partner",
    shortTitle: "Media & Support Partner",
    department: "Media & Support",
    tier: "partner",
    bio: "Battu Akash supports NexLayer's media activities and provides backup and general company support.",
    responsibilities: [
      "Supports company media activities.",
      "Provides backup and general company support.",
      "Contributes to media-related initiatives.",
    ],
  },
  {
    id: "somavaripati-syam-kumar",
    name: "Somavaripati Syam Kumar",
    initials: "SS",
    designation: "Creative & Media Support Partner",
    shortTitle: "Creative & Media Support Partner",
    department: "Creative & Media Support",
    tier: "partner",
    bio: "Somavaripati Syam Kumar supports creative initiatives and media-related activities, working alongside the digital marketing and creative team.",
    responsibilities: [
      "Supports creative initiatives.",
      "Contributes to media-related activities.",
      "Supports digital marketing and creative work alongside the relevant team members.",
    ],
  },
  {
    id: "balagam-balaji",
    name: "Balagam Balaji",
    initials: "BB",
    designation: "Technical Development Support",
    shortTitle: "Technical Development Support",
    department: "Technical Development Support",
    tier: "partner",
    bio: "Balagam Balaji supports NexLayer's technical initiatives and contributes to development-related work as an emerging contributor.",
    responsibilities: [
      "Supports company technical initiatives.",
      "Contributes to development-related activities.",
      "Supports technical development work as an emerging contributor.",
    ],
  },
];

export const allMembers: TeamMember[] = [...leadership, ...partners];

export const ceo = leadership[0] as TeamMember;
export const departmentLeads = leadership.slice(1);

export function getMember(id: string): TeamMember | undefined {
  return allMembers.find((m) => m.id === id);
}
