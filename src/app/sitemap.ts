import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { products } from "@/data/products";

const staticRoutes = [
  "",
  "/about",
  "/services",
  "/industries",
  "/products",
  "/projects",
  "/leadership",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = siteConfig.url.replace(/\/$/, "");

  const pages = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  // Placeholder entries are never submitted to search engines.
  const projectPages = projects
    .filter((p) => !p.isPlaceholder)
    .map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: now, priority: 0.6 }));
  const productPages = products
    .filter((p) => !p.isPlaceholder)
    .map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: now, priority: 0.6 }));

  return [...pages, ...projectPages, ...productPages];
}
