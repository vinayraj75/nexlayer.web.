/**
 * PRODUCTS — NexLayer's OWN products (kept separate from client projects).
 *
 * ⚠️  The entries below are PLACEHOLDER CONCEPTS (isPlaceholder: true) so the page
 *     structure is visible. They are NOT launched products. Replace or delete them,
 *     and always use an accurate status: Concept → In Development → Beta → Launched.
 */

export type ProductStatus = "Concept" | "In Development" | "Beta" | "Launched";

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  status: ProductStatus;
  image?: string;
  demoUrl?: string;
  isPlaceholder?: boolean;
};

export const productCategories = [
  { title: "AI Tools", description: "Intelligent assistants and AI-powered utilities." },
  { title: "Business Software", description: "Applications that help organisations run day to day." },
  { title: "Automation Platforms", description: "Tools that remove repetitive manual work." },
] as const;

export const products: Product[] = [
  {
    slug: "sample-ai-tool",
    name: "Sample Product — AI Tool",
    category: "AI Tools",
    tagline: "Placeholder concept. Replace with a real NexLayer product.",
    description:
      "This is a placeholder used to demonstrate the product layout. Describe what the product does, who it is for, and what stage it is really at.",
    features: ["Key feature (to be added)", "Key feature (to be added)", "Key feature (to be added)"],
    status: "Concept",
    isPlaceholder: true,
  },
  {
    slug: "sample-business-software",
    name: "Sample Product — Business Software",
    category: "Business Software",
    tagline: "Placeholder concept. Replace with a real NexLayer product.",
    description:
      "This is a placeholder used to demonstrate the product layout. Describe what the product does, who it is for, and what stage it is really at.",
    features: ["Key feature (to be added)", "Key feature (to be added)", "Key feature (to be added)"],
    status: "Concept",
    isPlaceholder: true,
  },
  {
    slug: "sample-automation-platform",
    name: "Sample Product — Automation Platform",
    category: "Automation Platforms",
    tagline: "Placeholder concept. Replace with a real NexLayer product.",
    description:
      "This is a placeholder used to demonstrate the product layout. Describe what the product does, who it is for, and what stage it is really at.",
    features: ["Key feature (to be added)", "Key feature (to be added)", "Key feature (to be added)"],
    status: "Concept",
    isPlaceholder: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
