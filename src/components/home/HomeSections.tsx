import Link from "next/link";
import { ArrowRight, ExternalLink, Plus, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faq";
import { industries } from "@/data/industries";
import { principles, processSteps } from "@/data/process";
import { googleRating, reviews } from "@/data/reviews";
import { services } from "@/data/services";
import { leadership, partners } from "@/data/team";
import { technologies } from "@/data/technologies";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/cn";

function Block({ id, mist, children }: { id: string; mist?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} data-tone={mist ? "mist" : "light"} aria-labelledby={`${id}-title`} className="bg-surface py-20 sm:py-28">
      <Container>{children}</Container>
    </section>
  );
}

export function TechMarquee() {
  const items = technologies.flatMap((t) => t.items);
  return (
    <section data-tone="light" aria-label="Technologies we work with" className="border-y border-line bg-white py-10">
      <p className="mb-6 text-center text-sm font-medium text-subtle">Technologies we work with</p>
      <div className="marquee">
        <div>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex gap-10 pr-10">
              {items.map((i) => (
                <li key={i} className="whitespace-nowrap text-xl font-medium text-steel-500">{i}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <Block id="services">
      <SectionHeading id="services-title" align="center" eyebrow="Our services" title="Everything you need to design, build, and run software" description="One team from the first idea to deployment and ongoing improvement." />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <li key={s.slug} className={cn(i === 0 && "lg:col-span-3")}>
              <Link
                href={`/services#${s.slug}`}
                data-tone={i === 0 ? "dark" : "light"}
                className={cn(
                  "group flex h-full flex-col rounded-3xl border p-7 transition-colors duration-200",
                  i === 0 ? "border-ink-950 bg-ink-950 hover:bg-ink-800" : "border-line bg-card hover:border-ink-900",
                )}
              >
                <Icon aria-hidden className="size-6" />
                <h3 className="mt-8 text-xl font-medium">{s.title}</h3>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{s.summary}</p>
                <span className="link-arrow mt-auto pt-6">Learn more <ArrowRight aria-hidden className="size-4" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

export function Industries() {
  return (
    <Block id="industries" mist>
      <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div data-tone="dark" className="grain relative isolate overflow-hidden rounded-3xl bg-ink-950 p-8 sm:p-10 lg:sticky lg:top-28">
          <SectionHeading id="industries-title" eyebrow="Industries" title="Technology shaped around your field" description="Where software, automation, and AI can make a practical difference." />
          <div className="relative z-10 mt-8">
            <ButtonLink href="/industries" arrow>See all industries</ButtonLink>
          </div>
        </div>
        <ul className="space-y-4">
          {industries.map((n) => {
            const Icon = getIcon(n.icon);
            return (
              <li key={n.slug}>
                <Reveal>
                  <article className="rounded-3xl border border-line bg-card p-7 sm:p-8">
                    <Icon aria-hidden className="size-6" />
                    <h3 className="mt-5 text-2xl font-medium">{n.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{n.intro}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {n.solutions.map((x) => (
                        <li key={x} className="rounded-full border border-line px-3 py-1.5 text-sm">{x}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Block>
  );
}

export function WhyUs() {
  return (
    <Block id="why-us">
      <SectionHeading id="why-us-title" align="center" eyebrow="Why us" title="How we think about your project" />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} data-tone={i === 0 || i === 4 ? "dark" : "light"} className={cn("rounded-3xl border p-8", i === 0 || i === 4 ? "border-ink-950 bg-ink-950" : "border-line bg-card")}>
            <h3 className="text-xl font-medium">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}

export function ProcessSteps() {
  return (
    <Block id="process" mist>
      <SectionHeading id="process-title" align="center" eyebrow="Our process" title="Seven clear steps from idea to launch" />
      <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <li key={s.title} className={cn("rounded-3xl border border-line bg-card p-7", i === 6 && "lg:col-span-2")}>
            <span className="flex size-10 items-center justify-center rounded-full bg-ink-950 text-sm font-medium text-white">{i + 1}</span>
            <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.description}</p>
          </li>
        ))}
      </ol>
    </Block>
  );
}

export function Team() {
  return (
    <Block id="team">
      <SectionHeading id="team-title" align="center" eyebrow="Our team" title="The people behind NexLayer" />
      <ul className="mt-14 flex flex-wrap justify-center gap-4">
        {[...leadership, ...partners].map((m) => (
          <li key={m.id} className="w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
            <Link href={`/leadership#${m.id}`} data-tone="dark" className="flex h-full flex-col rounded-3xl bg-ink-950 p-3 transition-transform duration-200 hover:-translate-y-1">
              <span aria-hidden className="grain relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-ink-600 to-ink-800 text-4xl font-medium">
                {m.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.photo} alt="" className="size-full object-cover" loading="lazy" />
                ) : (
                  <span className="text-silver">{m.initials}</span>
                )}
              </span>
              <span className="px-2 pb-2 pt-4">
                <span className="block font-medium leading-snug">{m.name}</span>
                <span className="mt-1 block text-sm leading-snug text-muted">{m.shortTitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} out of 5 stars`} className="inline-flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={cn("size-5", i < n ? "fill-current" : "opacity-30")} />
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <Block id="reviews" mist>
      <SectionHeading id="reviews-title" align="center" eyebrow="Reviews" title="What people say about us" description="NexLayer Private Limited on Google." />
      <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-4 rounded-3xl border border-line bg-card p-8 text-center sm:p-12">
        <p className="text-7xl font-medium tracking-tight">{googleRating.score}</p>
        <Stars n={5} />
        <p className="text-muted">
          Based on {googleRating.count} Google reviews, as of {googleRating.asOf}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a href={googleRating.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Read reviews on Google <ExternalLink aria-hidden className="size-4" />
          </a>
          <a href={googleRating.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
            Write a review
          </a>
        </div>
      </div>
      {reviews.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name + r.text} className="rounded-3xl border border-line bg-card p-7">
              <Stars n={r.rating} />
              <blockquote className="mt-4 leading-relaxed">{r.text}</blockquote>
              <p className="mt-5 text-sm font-medium">{r.name}</p>
              {r.date ? <p className="text-sm text-subtle">{r.date} · Google review</p> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </Block>
  );
}

export function Faq() {
  return (
    <Block id="faq">
      <SectionHeading id="faq-title" align="center" eyebrow="FAQs" title="Frequently asked questions" />
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-3xl border border-line bg-card">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus aria-hidden className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Block>
  );
}
