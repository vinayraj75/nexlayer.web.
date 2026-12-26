import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This layer doesn't exist."
      description="The page you're looking for has moved or never existed. Let's get you back on track."
    >
      <ButtonLink href="/" metal arrow>
        Back to home
      </ButtonLink>
      <ButtonLink href="/contact" variant="secondary">
        Contact us
      </ButtonLink>
    </PageHero>
  );
}
