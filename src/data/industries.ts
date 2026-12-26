import type { IconName } from "@/lib/icons";

export type Industry = {
  slug: string;
  icon: IconName;
  title: string;
  /** Heading on the Industries page when it differs from the homepage title. */
  pageTitle?: string;
  /** One-line version for the homepage grid. */
  blurb: string;
  intro: string;
  challenges: string[];
  opportunities: string[];
  solutions: string[];
};

/**
 * These describe where technology can help. They do NOT imply that NexLayer
 * has existing clients or contracts in any of these sectors.
 */
export const industries: Industry[] = [
  {
    slug: "healthcare",
    icon: "HeartPulse",
    title: "Healthcare",
    blurb: "Simpler scheduling, records workflows, and patient communication.",
    intro:
      "Healthcare organisations handle sensitive information, complex scheduling, and many disconnected systems, all under high expectations for privacy and reliability.",
    challenges: [
      "Fragmented patient and administrative records",
      "Manual appointment and follow-up workflows",
      "Strict expectations around privacy and data protection",
    ],
    opportunities: [
      "Digital scheduling and patient communication",
      "Document digitisation and records workflows",
      "Data analysis tools that support decision-making",
    ],
    solutions: [
      "Appointment and booking portals",
      "Internal tools for records and reporting",
      "Automation for reminders and paperwork",
    ],
  },
  {
    slug: "education",
    icon: "GraduationCap",
    title: "Education",
    blurb: "Learning platforms, administrative tools, and AI-assisted study.",
    intro:
      "Schools, colleges, and training providers balance learner engagement, administrative workload, and access to quality learning resources.",
    challenges: [
      "Limited personalisation for individual learners",
      "Heavy administrative workload for staff",
      "Keeping learners engaged online and in person",
    ],
    opportunities: [
      "Learning platforms and content management",
      "AI-assisted tutoring and feedback tools",
      "Analytics on learner progress",
    ],
    solutions: [
      "Learning management portals",
      "AI-assisted study and question-answering tools",
      "Admissions, attendance, and fee workflow tools",
    ],
  },
  {
    slug: "e-commerce-retail",
    icon: "ShoppingBag",
    title: "E-commerce & Retail",
    blurb: "Storefronts, inventory tooling, and customer-support automation.",
    intro:
      "Retail and online businesses must manage inventory, orders, and customer expectations across several channels at once.",
    challenges: [
      "Inventory and order management across channels",
      "High volume of repetitive customer questions",
      "Personalisation and conversion",
    ],
    opportunities: [
      "Custom storefronts and checkout experiences",
      "Recommendation and demand-forecasting models",
      "Automated order and support workflows",
    ],
    solutions: [
      "Custom storefronts and admin dashboards",
      "Inventory and order tracking tools",
      "Assistants for common customer questions",
    ],
  },
  {
    slug: "finance",
    icon: "Landmark",
    title: "Financial Services",
    pageTitle: "Finance",
    blurb: "Reporting dashboards, document workflows, and secure internal tools.",
    intro:
      "Financial organisations work within heavy documentation, reporting, and security requirements, where accuracy and trust are essential.",
    challenges: [
      "Documentation-heavy, compliance-driven processes",
      "Manual reconciliation and reporting",
      "High expectations for security and trust",
    ],
    opportunities: [
      "Automated reporting and reconciliation",
      "Document extraction and processing",
      "Secure customer and staff portals",
    ],
    solutions: [
      "Reporting dashboards",
      "Document-processing workflows",
      "Secure internal tools with role-based access",
    ],
  },
  {
    slug: "logistics",
    icon: "Truck",
    title: "Logistics",
    blurb: "Tracking dashboards, dispatch tools, and system integrations.",
    intro:
      "Logistics operations depend on visibility, coordination, and timely information across warehouses, vehicles, and partners.",
    challenges: [
      "Limited visibility across shipments and fleets",
      "Route and schedule planning",
      "Paperwork and hand-offs between parties",
    ],
    opportunities: [
      "Real-time tracking dashboards",
      "Planning and forecasting models",
      "Integration between warehouse and delivery systems",
    ],
    solutions: [
      "Operations dashboards",
      "Dispatch and delivery management tools",
      "API integrations between logistics systems",
    ],
  },
  {
    slug: "business-enterprise",
    icon: "Building2",
    title: "Business & Enterprise",
    blurb: "Internal platforms, integrations, and workflow automation.",
    intro:
      "Established organisations often run on legacy tools and manual processes that span several departments.",
    challenges: [
      "Legacy and disconnected systems",
      "Manual, cross-department processes",
      "Data scattered across many tools",
    ],
    opportunities: [
      "Workflow and approval automation",
      "Internal portals and self-service tools",
      "Integrated reporting",
    ],
    solutions: [
      "Custom internal platforms",
      "System integrations and APIs",
      "Automation of approvals and reporting",
    ],
  },
  {
    slug: "startups",
    icon: "Rocket",
    title: "Startups",
    blurb: "MVP builds, technical guidance, and scalable foundations.",
    intro:
      "Early-stage teams need to validate ideas quickly while building foundations that will not have to be thrown away.",
    challenges: [
      "Limited in-house engineering capacity",
      "Pressure to validate ideas quickly",
      "Scaling an MVP responsibly",
    ],
    opportunities: [
      "Rapid MVP development",
      "Modern, scalable technology stacks",
      "Experienced technical guidance",
    ],
    solutions: [
      "MVP design and development",
      "Architecture and technology advice",
      "Iteration support as the product grows",
    ],
  },
];

/** Extra tile shown only in the homepage grid. */
export const otherIndustries = {
  title: "Other technology-driven businesses",
  blurb: "If technology can help your sector, we are glad to explore it with you.",
};
