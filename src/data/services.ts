import type { IconName } from "@/lib/icons";

export type Service = {
  slug: string;
  icon: IconName;
  /** Title used on cards. */
  title: string;
  /** Heading used on the detailed Services page (falls back to title). */
  pageTitle?: string;
  summary: string;
  description: string;
  problem: string;
  approach: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "ai-machine-learning",
    icon: "Brain",
    title: "Artificial Intelligence & Machine Learning",
    summary:
      "Intelligent applications, predictive systems, and machine learning workflows built around your data.",
    description:
      "We design and build machine learning workflows and intelligent applications that turn data into practical decisions — from classification and prediction to recommendations and anomaly detection.",
    problem:
      "Valuable data sits unused, and important decisions still depend on manual analysis or guesswork.",
    approach: [
      "Assess the problem, the available data, and whether machine learning is the right tool.",
      "Prototype models and measure them against agreed evaluation criteria.",
      "Integrate the model into a maintainable application or workflow.",
      "Monitor results and improve as your data and needs change.",
    ],
    cta: "Discuss an AI project",
  },
  {
    slug: "generative-ai",
    icon: "Sparkles",
    title: "Generative AI Solutions",
    pageTitle: "Generative AI",
    summary:
      "AI-powered workflows, intelligent assistants, document processing, and generative AI integrations.",
    description:
      "We integrate generative AI into real business workflows — assistants that answer from your own documents, tools that draft and summarise, and pipelines that process unstructured content.",
    problem:
      "Teams lose hours to repetitive writing, searching, summarising, and document handling.",
    approach: [
      "Define the use case, the users, and the guardrails the system needs.",
      "Connect language models to your content with retrieval and structured outputs.",
      "Keep people in the loop with review steps where accuracy matters.",
      "Evaluate outputs, add logging and safeguards, and refine over time.",
    ],
    cta: "Explore generative AI",
  },
  {
    slug: "custom-software",
    icon: "CodeXml",
    title: "Custom Software Development",
    summary:
      "Business applications, custom platforms, internal tools, and software systems.",
    description:
      "We build software around the way your organisation actually works — business applications, internal tools, and platforms designed to be maintained and extended.",
    problem:
      "Off-the-shelf tools do not fit your process, so work is split across spreadsheets and disconnected systems.",
    approach: [
      "Clarify requirements and priorities together.",
      "Plan the architecture and a realistic delivery roadmap.",
      "Build iteratively with regular demonstrations and feedback.",
      "Document the system and support the handover.",
    ],
    cta: "Plan a software project",
  },
  {
    slug: "web-development",
    icon: "Globe",
    title: "Web Application Development",
    pageTitle: "Web Development",
    summary:
      "Responsive websites, dashboards, portals, and web applications.",
    description:
      "We build fast, accessible, and responsive web experiences — from company websites to dashboards, customer portals, and full web applications.",
    problem:
      "Outdated or slow web experiences fail to represent the business or support the people using them.",
    approach: [
      "Shape the information architecture and user flows.",
      "Build with modern frameworks such as React and Next.js.",
      "Optimise for performance, accessibility, and search visibility.",
      "Deploy, monitor, and keep improving after launch.",
    ],
    cta: "Start a web project",
  },
  {
    slug: "mobile-development",
    icon: "Smartphone",
    title: "Mobile Application Development",
    pageTitle: "Mobile Development",
    summary:
      "Modern mobile application development and cross-platform solutions.",
    description:
      "We create mobile applications that give customers and teams access on the go, using cross-platform approaches where they make sense.",
    problem:
      "Customers or staff need mobile access, but there is no app — or the experience differs between platforms.",
    approach: [
      "Scope a focused first version that delivers real value.",
      "Design interfaces for touch and small screens.",
      "Build with a cross-platform approach where appropriate.",
      "Test on real devices and support the release process.",
    ],
    cta: "Discuss a mobile app",
  },
  {
    slug: "automation",
    icon: "Workflow",
    title: "Business Automation",
    pageTitle: "Automation",
    summary:
      "Workflow automation, business process optimisation, and system integrations.",
    description:
      "We remove repetitive manual work by automating workflows and connecting the systems your team already uses.",
    problem:
      "Repetitive tasks, copy-and-paste between tools, and slow hand-offs consume time and introduce errors.",
    approach: [
      "Map the current process and identify steps worth automating.",
      "Automate with scripts, integrations, or workflow tools as appropriate.",
      "Add monitoring and error handling so automations can be trusted.",
      "Review and refine as the process evolves.",
    ],
    cta: "Automate a process",
  },
  {
    slug: "cloud",
    icon: "Cloud",
    title: "Cloud Solutions",
    summary:
      "Cloud-ready architecture, deployment, scalability, and infrastructure integration.",
    description:
      "We design and deploy applications for the cloud, with sensible environments, automated deployment, and room to scale.",
    problem:
      "Applications are hard to deploy, scale, or maintain reliably, and infrastructure decisions are unclear.",
    approach: [
      "Design a cloud-ready architecture that fits the workload.",
      "Set up environments and automated build-and-deploy pipelines.",
      "Configure hosting, storage, and monitoring.",
      "Plan for growth and keep an eye on cost.",
    ],
    cta: "Talk about cloud",
  },
  {
    slug: "api-backend",
    icon: "Webhook",
    title: "API Development & Integration",
    pageTitle: "API & Backend Engineering",
    summary:
      "Backend systems, REST APIs, authentication, and third-party integrations.",
    description:
      "We build the backend that applications depend on — secure REST APIs, authentication, data models, and integrations with the services you use.",
    problem:
      "Systems do not talk to each other, or applications lack a secure and reliable backend.",
    approach: [
      "Define data models and API contracts.",
      "Build REST APIs with authentication, validation, and clear errors.",
      "Integrate third-party services and internal systems.",
      "Document and test so others can build on top.",
    ],
    cta: "Discuss an API project",
  },
  {
    slug: "ui-ux-design",
    icon: "PenTool",
    title: "UI/UX Design",
    summary:
      "User research, wireframes, interface design, and usability-focused experiences.",
    description:
      "We design interfaces people can use without instructions — grounded in user goals, tested through prototypes, and consistent across the product.",
    problem:
      "Confusing interfaces slow users down and hide the value of the product underneath.",
    approach: [
      "Understand the users, their goals, and the context of use.",
      "Create wireframes and flows to test the structure early.",
      "Design the visual interface and interactive prototypes.",
      "Review usability and iterate before and after build.",
    ],
    cta: "Design with us",
  },
  {
    slug: "consulting",
    icon: "Compass",
    title: "Technology Consulting",
    summary:
      "Practical guidance on technology choices, architecture, and roadmaps.",
    description:
      "We help you decide what to build, how to build it, and in what order — with honest advice on options and trade-offs.",
    problem:
      "It is unclear which technology, architecture, or roadmap best fits the business and its constraints.",
    approach: [
      "Understand the goals, constraints, and current systems.",
      "Compare realistic options and their trade-offs.",
      "Recommend a practical roadmap.",
      "Stay involved during implementation if helpful.",
    ],
    cta: "Book a consultation",
  },
];
