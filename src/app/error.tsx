"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section tone="dark" grain beam className="min-h-[70svh] pt-44">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-subtle">Something went wrong</p>
        <h1 className="h-page mt-4 max-w-3xl">We hit an unexpected problem.</h1>
        <p className="lead mt-6 max-w-xl text-muted">
          Please try again. If it keeps happening, let us know through the contact page.
        </p>
        <button type="button" onClick={reset} className="btn btn-primary metal-fill btn-lg mt-9">
          Try again
        </button>
      </Container>
    </Section>
  );
}
