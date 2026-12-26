import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { footerGroups, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  const { contact, social } = siteConfig;
  const hasContact = Boolean(contact.email || contact.phone || contact.address);

  return (
    <footer data-tone="dark" className="relative isolate overflow-hidden bg-ink-950 text-fg grain">
      <div aria-hidden className="hairline" />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="NexLayer — home" className="inline-block">
              <Logo variant="lockup" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-subtle">
              {siteConfig.descriptor.join(" • ")}
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Services">
            <h2 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-muted transition-colors hover:text-white"
                  >
                    {s.pageTitle ?? s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-sm font-medium text-white">
                  All services →
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-subtle">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {contact.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Mail aria-hidden className="size-4 shrink-0" />
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Phone aria-hidden className="size-4 shrink-0" />
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.address ? <li className="leading-relaxed">{contact.address}</li> : null}
              {!hasContact ? (
                <li className="leading-relaxed">Tell us about your project through our contact form.</li>
              ) : null}
              <li>
                <Link href="/contact" className="font-medium text-white">
                  Contact us →
                </Link>
              </li>
            </ul>
            {social.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
