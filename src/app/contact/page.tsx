import Script from "next/script";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactDetails, siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Start a project with VYRISE through a premium contact experience built for quick inquiries and structured leads.",
  path: "/contact",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact VYRISE",
  url: `${siteConfig.url}/contact`,
  description: "Premium lead capture page for VYRISE inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <Script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <PageHero
        eyebrow="Contact"
        title="Start the conversation with a cleaner, faster inquiry flow."
        description="The contact page now supports a more premium lead capture experience for brands reaching out to VYRISE from Bangalore and beyond."
      />

      <section className="section-padding">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Direct contact"
              title="Trust-building details belong next to the lead form, not hidden in the footer."
              description="The client requested stronger credibility cues, so the contact page now supports clearer brand positioning, location context, and future lead-tracking workflows."
            />
            <div className="mt-8 grid gap-4">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="glass-card p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    {detail.label}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[var(--color-ink)]">{detail.value}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{detail.hint}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[30px] bg-[var(--color-ink)] p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/[0.6]">
                Internal workflow
              </p>
              <p className="mt-4 text-sm leading-7 text-white/[0.75]">
                Leads captured here can flow into the VYRISE internal dashboard through the new login and lead-tracking pages once production credentials are connected.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
