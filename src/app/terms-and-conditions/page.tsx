import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply to your use of the NexLayer Private Limited website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`These terms apply to your use of the ${siteConfig.legalName} website. By using the site you agree to them. If you do not agree, please do not use the site.`}
      sections={[
        {
          heading: "Use of the website",
          body: [
            "You may use this website for lawful purposes only. You must not attempt to disrupt it, gain unauthorised access, or submit unlawful, misleading, or harmful content through our forms.",
          ],
        },
        {
          heading: "Information on this site",
          body: [
            "The content here is provided for general information about NexLayer and its services. It is not a binding offer. Specific services are provided under a separate written agreement.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The NexLayer name, logo, design, text, and other content on this site belong to NexLayer Private Limited or its licensors. You may not copy or reuse them without written permission.",
          ],
        },
        {
          heading: "Enquiries and communications",
          body: [
            "Submitting a form does not create a client relationship or any obligation on either side. Please do not send confidential or sensitive information through the website forms.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "Links to other websites are provided for convenience. We do not control and are not responsible for third-party sites.",
          ],
        },
        {
          heading: "Disclaimer and limitation of liability",
          body: [
            "The website is provided on an \"as is\" and \"as available\" basis. To the fullest extent permitted by law, NexLayer is not liable for any loss arising from your use of, or inability to use, the website.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "The governing law and jurisdiction should be stated here once confirmed by the company and its legal adviser.",
          ],
        },
      ]}
    />
  );
}
