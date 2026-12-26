import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

type Props = { title?: string; description?: string; cta?: string; href?: string };

/** Closing call-to-action used on the homepage and inner pages. */
export function CTASection({
  title = "Have an idea? Let's build what's next.",
  description = "Tell us about your business challenge, product idea, or technology requirements. Let's explore how NexLayer can help.",
  cta = "Start a conversation",
  href = "/contact",
}: Props) {
  const { phone } = siteConfig.contact;
  return (
    <section aria-labelledby="cta-title" className="bg-white py-12 sm:py-16">
      <Container>
        <Reveal>
          <div data-tone="dark" className="grain beam relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-16 text-center sm:py-24">
            <h2 id="cta-title" className="h-section mx-auto max-w-3xl">{title}</h2>
            <p className="lead mx-auto mt-6 max-w-2xl text-muted">{description}</p>
            <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href={href} size="lg" arrow>{cta}</ButtonLink>
              {phone ? (
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="btn btn-secondary btn-lg">
                  <Phone aria-hidden className="size-4" /> {phone}
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
