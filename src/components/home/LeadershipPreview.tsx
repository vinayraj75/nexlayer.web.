import Link from "next/link";
import { Avatar } from "@/components/leadership/Avatar";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ceo, departmentLeads } from "@/data/team";

export function LeadershipPreview() {
  return (
    <Section tone="mist" labelledBy="leadership-title">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="leadership-title"
            eyebrow="Leadership"
            title="Meet the People Behind NexLayer."
            description="Leadership, technology, operations, and creative minds working together to build the next layer of intelligent technology."
          />
          <ButtonLink href="/leadership" variant="secondary" arrow className="self-start lg:self-auto">
            Explore Our Leadership
          </ButtonLink>
        </div>

        <Reveal>
          <div className="mt-14 grid items-center gap-8 rounded-3xl border border-line bg-card p-6 sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-10">
            <Avatar member={ceo} size="xl" />
            <div>
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                {ceo.shortTitle}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{ceo.name}</h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{ceo.bio}</p>
              <div className="mt-6">
                <TextLink href={`/leadership#${ceo.id}`}>View full profile</TextLink>
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {departmentLeads.map((m, i) => (
            <li key={m.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <Link
                  href={`/leadership#${m.id}`}
                  className="group flex h-full flex-col gap-5 rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-strong"
                >
                  <Avatar member={m} size="sm" />
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-subtle">
                      {m.department}
                    </p>
                    <h3 className="h-card mt-2">{m.name}</h3>
                    <p className="mt-1 text-sm text-muted">{m.shortTitle}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
