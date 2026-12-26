/**
 * Central, editable company configuration.
 * Anything not supplied (social URLs, address, phone) is intentionally
 * left empty and is simply hidden by the UI until you fill it in.
 */

export const siteConfig = {
  name: "NexLayer",
  legalName: "NexLayer Private Limited",
  tagline: "Building the Next Layer of Intelligent Technology.",
  descriptor: ["AI", "Software Engineering", "Automation", "Cloud Solutions"],
  description:
    "NexLayer Private Limited is a technology company building intelligent digital products, custom software, AI solutions, and automation systems.",
  /** Small spaced line that appears under the name in the official logo lockup. Set to "" to hide. */
  logoSubline: "DAAAV",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexlayerweb.in",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "093929 95620",
    address:
      "Sri Durga Naga Palace, Sunkaravari Thota, Venkatapuram, Venna Valli Vari Peta, Eluru, Andhra Pradesh 534001",
  },
  /** Add ONLY official profile URLs, e.g. { label: "LinkedIn", href: "https://…" } */
  social: [] as Array<{ label: string; href: string }>,
  /**
   * While true, placeholder projects/products and the draft legal pages show a
   * clear notice so nothing unverified is mistaken for real company information.
   * Set to false once real content has replaced the placeholders.
   */
  showPlaceholderNotices: true,
  legalLastUpdated: "20 December 2026",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Leadership", href: "/leadership" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerGroups: Array<{ title: string; links: NavItem[] }> = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Leadership & Team", href: "/leadership" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Industries", href: "/industries" },
      { label: "Products & Solutions", href: "/products" },
      { label: "Projects", href: "/projects" },
    ],
  },
];
