import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Faq, Industries, ProcessSteps, Reviews, Services, Team, TechMarquee, WhyUs } from "@/components/home/HomeSections";
import { CTASection } from "@/components/shared/CTASection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Services />
      <Industries />
      <WhyUs />
      <ProcessSteps />
      <Team />
      <Reviews />
      <Faq />
      <CTASection />
    </>
  );
}
