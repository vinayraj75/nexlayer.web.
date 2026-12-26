import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProductVisual } from "@/components/products/ProductVisual";
import { CTASection } from "@/components/shared/CTASection";
import { Badge, PlaceholderNotice } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getProduct, products } from "@/data/products";
import { siteConfig } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    robots: product.isPlaceholder ? { index: false, follow: false } : undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <PageHero eyebrow={product.category} title={product.name} description={product.tagline}>
        <ButtonLink href={`/contact?topic=General&ref=${encodeURIComponent(product.name)}`} metal arrow>
          Enquire about this product
        </ButtonLink>
        {product.demoUrl ? (
          <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            View demo <ArrowUpRight aria-hidden className="size-4" />
          </a>
        ) : null}
      </PageHero>

      <Section tone="light" labelledBy="product-overview">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="space-y-8">
            {product.isPlaceholder && siteConfig.showPlaceholderNotices ? (
              <PlaceholderNotice>
                This is a placeholder concept, not a launched product. Replace it in{" "}
                <code className="font-mono text-[0.8rem]">src/data/products.ts</code>.
              </PlaceholderNotice>
            ) : null}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="outline">Status</Badge>
                <Badge>{product.status}</Badge>
              </div>
              <h2 id="product-overview" className="h-section mt-6">
                Overview
              </h2>
              <p className="lead mt-5 text-muted">{product.description}</p>
            </div>
            <div>
              <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                Key features
              </h3>
              <ul className="mt-5 space-y-3.5">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-steel-400" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <ProductVisual product={product} />
            <Link href="/products" className="link-arrow mt-8 text-sm">
              <ArrowLeft aria-hidden className="size-4" />
              All products
            </Link>
          </div>
        </Container>
      </Section>

      <CTASection
        title="Want to know more?"
        description="Ask about availability, early access, or how this product could fit your needs."
        cta="Contact us"
      />
    </>
  );
}
