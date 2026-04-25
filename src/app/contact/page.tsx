import Image from "next/image";
import Script from "next/script";
import { Clock3, Mail, MapPin, PhoneCall, Sparkles } from "lucide-react";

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
    "Start a project with Aureliya through a premium contact experience built for quick inquiries and structured leads.",
  path: "/contact",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Aureliya",
  url: `${siteConfig.url}/contact`,
  description: "Premium lead capture page for Aureliya inquiries.",
};

const contactIcons = [Mail, PhoneCall, MapPin];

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
        title="Start a sharper project conversation with a clearer, premium brief."
        description="Use the Aureliya contact page to share your goals, timeline, and required support so the right strategy, creative, and execution path can be scoped faster."
      />

      <section className="section-padding">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Direct contact"
                title="Everything needed for a confident first impression should sit beside the enquiry form."
                description="Aureliya works best when the brief is clear early. This page is structured to make the first touchpoint feel more premium, more direct, and easier to action."
              />

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Response style", value: "Direct and structured", icon: Sparkles },
                  { label: "Best use", value: "Projects and retainers", icon: Clock3 },
                  { label: "Base", value: siteConfig.location, icon: MapPin },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-[22px] border border-[rgba(121,132,169,0.14)] bg-white px-5 py-4 shadow-[0_16px_42px_rgba(15,23,42,0.05)]"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-soft)] text-[var(--color-accent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[var(--color-ink)]">{item.value}</p>
                    </div>
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-[32px] border border-[rgba(121,132,169,0.14)] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.07)]">
                <div className="relative h-[320px]">
                  <Image
                    src="/content/contact-premium-brief.png"
                    alt="Aureliya premium consultation setup"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,58,0.08),rgba(7,22,58,0.62))]" />
                  <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/18 bg-white/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
                    Premium briefing flow
                  </div>
                  <div className="absolute inset-x-5 bottom-5 rounded-[24px] border border-white/14 bg-white/10 p-5 text-white backdrop-blur">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                      Why this page matters
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/84">
                      A stronger first brief leads to faster alignment on strategy, content, campaigns, branding, and delivery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {contactDetails.map((detail, index) => {
                  const Icon = contactIcons[index] ?? Mail;
                  return (
                    <div
                      key={detail.label}
                      className="rounded-[24px] border border-[rgba(121,132,169,0.14)] bg-white p-5 shadow-[0_14px_42px_rgba(15,23,42,0.05)]"
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-soft)] text-[var(--color-accent)]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                            {detail.label}
                          </p>
                          <p className="mt-2 text-xl font-semibold text-[var(--color-ink)]">{detail.value}</p>
                          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{detail.hint}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-[30px] bg-[linear-gradient(145deg,#08132f,#13244a)] p-6 text-white shadow-[0_24px_70px_rgba(7,22,58,0.14)]">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/[0.6]">
                  Best way to brief Aureliya
                </p>
                <p className="mt-4 text-sm leading-7 text-white/[0.78]">
                  Share the business goal, audience, current bottleneck, and what success should look like. That gives the team enough context to recommend the right mix of strategy, creative, media, and delivery.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-[34px] border border-[rgba(121,132,169,0.14)] bg-white shadow-[0_28px_80px_rgba(15,23,42,0.08)]">
              <div className="border-b border-[rgba(121,132,169,0.14)] px-7 py-6 sm:px-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Project enquiry
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink)] sm:text-[2rem]">
                  Send a brief the team can actually work with.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
                  Use the form to share your goals, business context, timeline, and what kind of support you need. The cleaner the brief, the faster Aureliya can respond with the right direction.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-[var(--color-soft)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    Strategy-first onboarding
                  </span>
                  <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-[var(--color-soft)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    Clearer qualification
                  </span>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <ContactForm />
              </div>
              <div className="border-t border-[rgba(121,132,169,0.14)] px-7 py-5 text-sm text-[var(--color-muted)] sm:px-8">
                Prefer a faster route? Use the floating assistant for quick qualification or the WhatsApp action for direct outreach.
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
