import type { Metadata } from "next";
import { LeadershipExplorer } from "@/components/leadership/LeadershipExplorer";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Leadership & Team",
  description:
    "Meet the leadership team behind NexLayer Private Limited, along with our partners and extended team.",
  alternates: { canonical: "/leadership" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Team"
        title="Meet the People Behind NexLayer."
        description="Leadership, technology, operations, and creative minds working together to build the next layer of intelligent technology."
      />
      <LeadershipExplorer />
      <CTASection
        title="Want to work with this team?"
        description="Whether you have a project in mind or want to join us, we'd love to hear from you."
        cta="Get in touch"
      />
    </>
  );
}
