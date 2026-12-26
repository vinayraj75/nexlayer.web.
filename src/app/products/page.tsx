import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProductVisual } from "@/components/products/ProductVisual";
import { CTASection } from "@/components/shared/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productCategories, products } from "@/data/products";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Products & Solutions",
  description: "NexLayer's own products and technology solutions, with honest status for each.",
  alternates: { canonical: "/products" },
};

const statuses = [
  ["Concept", "An idea being explored. Not yet in development."],
  ["In Development", "Actively being designed and built."],
  ["Beta", "Available for early testing and feedback."],
  ["Launched", "Generally available."],
] as const;

export default function ProductsPage() {
  const hasPlaceholders = products.some((p) => p.isPlaceholder);

  return (
    <>
      <PageHero
        eyebrow="Products & Solutions"
        title="Products built by NexLayer."
        description="Our own products and technology solutions, kept separate from client projects. Every product shows its real status."
      />

      <Section tone="light" labelledBy="categories-title">
        <Container>
          <SectionHeading
            id="categories-title"
            eyebrow="Overview"
            title="Product categories."
            description="The areas where NexLayer is building its own technology."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {productCategories.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-line bg-card p-7">
                    <p className="font-mono text-sm text-subtle">{`0${i + 1}`}</p>
                    <h3 className="h-card mt-4">{c.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{c.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {statuses.map(([s, d]) => (
              <div key={s}>
                <dt>
                  <Badge tone="outline">{s}</Badge>
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section tone="mist" labelledBy="product-list-title">
        <Container>
          <SectionHeading id="product-list-title" eyebrow="Our products" title="Products and solutions." />

          {hasPlaceholders && siteConfig.showPlaceholderNotices ? (
            <p className="mt-8 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm">
              <strong className="font-semibold">Placeholder content: </strong>
              the entries below are concepts that show the layout only and are not launched products.
              Edit <code className="font-mono text-[0.8rem]">src/data/products.ts</code>.
            </p>
          ) : null}

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-card p-3 transition-colors hover:border-line-strong">
                  <ProductVisual product={p} />
                  <div className="flex flex-1 flex-col p-4 pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="outline">{p.category}</Badge>
                      <Badge>{p.status}</Badge>
                      {p.isPlaceholder && siteConfig.showPlaceholderNotices ? (
                        <Badge tone="notice">Placeholder</Badge>
                      ) : null}
                    </div>
                    <h3 className="h-card mt-4">
                      <Link href={`/products/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.tagline}</p>
                    <span className="link-arrow mt-auto pt-5 text-sm">
                      View product <ArrowRight aria-hidden className="size-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Interested in what we're building?"
        description="Ask about a product, request a demo when one is available, or tell us what you'd like to see next."
        cta="Send an enquiry"
        href="/contact?topic=General"
      />
    </>
  );
}
