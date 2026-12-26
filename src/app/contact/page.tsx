import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { topics, type Topic } from "@/lib/contact-schema";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell NexLayer about your business challenge, product idea, or technology requirements.",
  alternates: { canonical: "/contact" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const topicParam = first(sp.topic);
  const defaultTopic: Topic = (topics as readonly string[]).includes(topicParam ?? "")
    ? (topicParam as Topic)
    : "Project enquiry";
  const reference = first(sp.ref)?.slice(0, 120);
  const { email, phone, address } = siteConfig.contact;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you want to build."
        description="Tell us about your business challenge, product idea, or technology requirements. We'll explore how NexLayer can help."
      />

      <Section tone="light" labelledBy="contact-form-title">
        <Container className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <h2 id="contact-form-title" className="h-section">
              Send us a message.
            </h2>
            {reference ? (
              <p className="mt-4 text-sm text-subtle">
                Regarding: <span className="font-semibold text-fg">{reference}</span>
              </p>
            ) : null}
            <div className="mt-10">
              <EnquiryForm defaultTopic={defaultTopic} reference={reference} />
            </div>
          </div>

          <aside aria-label="Contact details" className="lg:pt-3">
            <h2 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
              Direct contact
            </h2>
            <ul className="mt-6 space-y-5">
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-3 font-medium hover:underline">
                    <Mail aria-hidden className="size-5 text-subtle" />
                    {email}
                  </a>
                </li>
              ) : null}
              {phone ? (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-3 font-medium hover:underline"
                  >
                    <Phone aria-hidden className="size-5 text-subtle" />
                    {phone}
                  </a>
                </li>
              ) : null}
              {address ? (
                <li className="flex gap-3 leading-relaxed">
                  <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-subtle" />
                  {address}
                </li>
              ) : null}
              {!email && !phone && !address ? (
                <li className="leading-relaxed text-muted">
                  Use the form and we&apos;ll reply by email. Direct contact details will appear here once
                  they are added to <code className="font-mono text-[0.8rem]">.env.local</code>.
                </li>
              ) : null}
            </ul>

            <div className="mt-10 rounded-2xl border border-line bg-card p-6">
              <h3 className="h-card">What happens next</h3>
              <ol className="mt-4 space-y-3 text-[0.92rem] leading-relaxed text-muted">
                <li>1. We read your message and review the details.</li>
                <li>2. We reply to discuss goals, scope, and next steps.</li>
                <li>3. If it&apos;s a fit, we outline an approach together.</li>
              </ol>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
