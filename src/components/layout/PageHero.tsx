import { LogoMark } from "@/components/brand/LogoMark";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

/** Light, centred hero used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, children }: Props) {
  return (
    <Section tone="mist" className="pb-16 pt-36 text-center sm:pb-24 sm:pt-44">
      <LogoMark
        tone="ink"
        className="pointer-events-none absolute -right-24 bottom-[-4rem] -z-10 w-[44rem] max-w-none opacity-[0.04] sm:right-[-6rem]"
      />
      <Container>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="h-page mx-auto max-w-4xl">{title}</h1>
        {description ? <p className="lead mx-auto mt-6 max-w-2xl text-muted">{description}</p> : null}
        {children ? <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div> : null}
      </Container>
    </Section>
  );
}
