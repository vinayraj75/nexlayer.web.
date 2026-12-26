import { Star } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { googleRating } from "@/data/reviews";

export function Hero() {
  return (
    <section data-tone="mist" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface pt-32 sm:pt-40">
      <Container className="text-center">
        <Reveal>
          <a href="#reviews" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium">
            <Star aria-hidden className="size-4 fill-current" />
            {googleRating.score} on Google · {googleRating.count} reviews
          </a>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 id="hero-title" className="h-display mx-auto mt-6 max-w-4xl">
            Building the next layer of intelligent technology.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead mx-auto mt-6 max-w-2xl text-muted">
            NexLayer turns ideas into working digital products through software engineering,
            artificial intelligence, automation, and cloud solutions.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" size="lg" arrow>Start a project</ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">Explore services</ButtonLink>
          </div>
        </Reveal>
      </Container>

      {/* Black dome carrying the silver mark */}
      <div aria-hidden className="relative mx-auto mt-14 h-56 w-full max-w-5xl sm:h-80">
        <div className="grain absolute left-1/2 top-0 aspect-square w-[34rem] -translate-x-1/2 overflow-hidden rounded-full bg-gradient-to-b from-ink-950 via-ink-800 to-ink-500 sm:w-[46rem]">
          <div className="absolute left-1/2 top-24 h-full w-40 -translate-x-1/2 bg-gradient-to-b from-white/25 to-transparent [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)] sm:top-36" />
        </div>
        <div className="anim-float absolute inset-x-0 top-8 flex justify-center sm:top-12">
          <LogoMark tone="silver" className="w-40 drop-shadow-2xl sm:w-64" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" />
      </div>
    </section>
  );
}
