import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NexLayer Private Limited collects, uses, and protects personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  const contactLine = siteConfig.contact.email
    ? `You can contact us at ${siteConfig.contact.email}.`
    : "You can contact us through the contact form on this website.";
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`${siteConfig.legalName} ("NexLayer", "we", "us") respects your privacy. This policy explains what information we collect through this website, how we use it, and the choices you have.`}
      sections={[
        {
          heading: "Information we collect",
          body: [
            "Information you give us: when you use our contact or careers form we receive your name, email address, optional company name, the topic you choose, and the message you write.",
            "Technical information: like most websites, our hosting provider may automatically record technical data such as IP address, browser type, and pages requested, for security and reliability.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            "We use your information to respond to your enquiry, to consider you for opportunities if you register interest, to operate and secure the website, and to improve our services.",
            "We do not sell your personal information.",
          ],
        },
        {
          heading: "Service providers",
          body: [
            "We may use trusted providers to deliver the website and handle enquiries, such as hosting, email delivery, and database services. They process information only to provide those services to us.",
          ],
        },
        {
          heading: "Retention",
          body: [
            "We keep enquiries for as long as needed to respond and to maintain a reasonable record of our communications, and then delete or anonymise them.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You may ask us to access, correct, or delete the personal information we hold about you, subject to applicable law. " + contactLine,
          ],
        },
        {
          heading: "Security",
          body: [
            "We use reasonable technical and organisational measures to protect information. No online service can be guaranteed to be completely secure.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "This website may link to other sites. We are not responsible for their content or privacy practices.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            `We may update this policy from time to time. The "Last updated" date at the top shows when it last changed.`,
          ],
        },
        {
          heading: "Contact",
          body: [`Questions about this policy? ${contactLine}`],
        },
      ]}
    />
  );
}
