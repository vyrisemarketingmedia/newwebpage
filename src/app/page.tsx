import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CirclePlay,
  Compass,
  Cpu,
  Film,
  GalleryVerticalEnd,
  Gauge,
  Layers3,
  MessagesSquare,
  Palette,
  PenSquare,
  Sparkles,
  Users,
} from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { PremiumHero } from "@/components/home/premium-hero";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  aboutPrinciples,
  collaborations,
  faqs,
  processSteps,
  services,
  siteConfig,
} from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Aureliya | Marketing Media for Modern Brands",
  description:
    "Aureliya Marketing Media helps brands grow through strategy, content, video production, influencer marketing, paid media, websites, and innovation-led execution.",
  path: "/",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.legalName,
  url: siteConfig.url,
  description: siteConfig.description,
  logo: `${siteConfig.url}/content/Aureliya%20Logo%20with%20bg.jpeg`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
};

export default function HomePage() {
  const serviceIcons = [
    Compass,
    Gauge,
    Film,
    Sparkles,
    Users,
    Palette,
    GalleryVerticalEnd,
    PenSquare,
    Cpu,
  ];
  const collaborationIcons = [
    Sparkles,
    CirclePlay,
    BriefcaseBusiness,
    BadgeCheck,
    Compass,
    Palette,
    Film,
  ];
  const serviceCardSpans = [
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
    "xl:col-span-4",
  ];

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <section className="px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
        <Container>
          <PremiumHero />
        </Container>
      </section>

      <section className="relative overflow-hidden py-20">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-[rgba(121,132,169,0.18)] bg-[linear-gradient(180deg,#ffffff_0%,#fbfcff_100%)] px-6 py-6 shadow-[0_30px_100px_rgba(15,23,42,0.08)] sm:px-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(74,67,242,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(74,67,242,0.06),transparent_18%)]" />
              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    Collaborations
                  </div>
                  <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[var(--color-ink)] sm:text-4xl">
                    Trusted across beauty, hospitality, enterprise, healthcare, and founder-led growth brands.
                  </h2>
                </div>
                <ButtonLink href="/portfolio" variant="ghost">
                  View portfolio
                </ButtonLink>
              </div>
              <div className="relative z-10 mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {collaborations.map((brand, index) => {
                  const Icon = collaborationIcons[index % collaborationIcons.length];
                  return (
                    <Reveal key={brand} delay={index * 0.05}>
                      <Link
                        href="/portfolio"
                        className="group relative block overflow-hidden rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-[linear-gradient(180deg,#ffffff_0%,#f7f8fc_100%)] px-5 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.04)] transition duration-300 hover:border-[rgba(74,67,242,0.22)] hover:shadow-[0_24px_56px_rgba(15,23,42,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(74,67,242,0.35)]"
                        aria-label={`View portfolio work related to ${brand}`}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(74,67,242,0.12),transparent_26%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(74,67,242,0.35),transparent)] opacity-0 transition duration-300 group-hover:opacity-100" />
                        <div className="relative flex items-start gap-4 transition duration-300 group-hover:-translate-y-1">
                          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#eef0ff,#f7f8ff)] text-[var(--color-accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition duration-300 group-hover:scale-105 group-hover:bg-[linear-gradient(135deg,#e7eaff,#f3f5ff)]">
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)] transition duration-300 group-hover:translate-x-0.5">
                                  {brand}
                                </p>
                                <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                                  Selected collaboration
                                </p>
                              </div>
                              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)] opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                            </div>
                            <div className="mt-5 flex items-center gap-2">
                              <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                                Brand partner
                              </span>
                              <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-white px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                                0{index + 1}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-divider bg-[linear-gradient(180deg,#eef2fb_0%,#f7f9fc_100%)] py-22">
        <Container className="space-y-10">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <Reveal>
              <div className="max-w-2xl">
                <SectionHeading
                  eyebrow="About Aureliya"
                  title="A premium growth partner built to unify strategy, media, branding, and execution."
                  description="Aureliya helps ambitious brands move with more clarity, stronger creative direction, and better-performing systems across content, campaigns, and digital experiences."
                />
                <div className="mt-8 grid gap-4">
                  <div className="rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-white p-6 shadow-[0_22px_70px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1">
                    <p className="text-sm leading-7 text-[var(--color-muted)]">
                      In a market full of fragmented vendors and disconnected campaigns, Aureliya brings strategy, storytelling, media, and conversion into one coordinated growth system.
                    </p>
                  </div>
                  <div className="rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-[linear-gradient(135deg,rgba(74,67,242,0.08),rgba(255,255,255,0.9))] p-6 shadow-[0_22px_70px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1">
                    <p className="text-sm leading-7 text-[var(--color-muted)]">
                      The brand approach blends sharp positioning, premium creative quality, and performance-led execution so every touchpoint looks stronger and converts with more confidence.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.04}>
              <article className="group relative overflow-hidden rounded-[32px] border border-[rgba(121,132,169,0.16)] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.07)]">
                <div className="grid gap-0 lg:grid-cols-[0.5fr_0.5fr]">
                  <div className="relative min-h-[260px] lg:min-h-[100%]">
                    <Image
                      src="/content/service-company-branding.png"
                      alt="Aureliya premium creative direction"
                      fill
                      sizes="(max-width: 1024px) 100vw, 36vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,16,34,0.08),rgba(9,16,34,0.34))]" />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soft)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Creative. Strategic. Technical.
                      </span>
                      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink)] sm:text-[2rem]">
                        Built for brands that want premium output without sacrificing speed, clarity, or performance.
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                        From founder-led brands to enterprise-facing teams, Aureliya supports the full growth journey with tighter creative systems, cleaner execution, and more confident presentation.
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                      <ArrowRight className="h-4 w-4" />
                      Premium growth partner
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {aboutPrinciples.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-[28px] border border-[rgba(121,132,169,0.16)] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(15,23,42,0.1)]">
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(74,67,242,0.14),transparent_72%)]" />
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#16244d,#4a43f2)] text-white shadow-[0_14px_30px_rgba(74,67,242,0.24)] transition duration-300 group-hover:scale-105">
                    {index === 0 ? <Compass className="h-5 w-5" /> : index === 1 ? <Sparkles className="h-5 w-5" /> : <Layers3 className="h-5 w-5" />}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-divider py-22">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Services"
                title="Integrated service lines designed to sharpen positioning, improve demand, and scale execution."
                description="Every service is structured to feel like a premium growth module, combining strategic clarity, stronger creative direction, and cleaner conversion outcomes."
              />
            </Reveal>
            <Reveal delay={0.06}>
              <div className="grid gap-4 sm:grid-cols-3">
                <article className="rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-white px-5 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_72px_rgba(15,23,42,0.09)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">09</p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-[var(--color-ink)]">Service lines</p>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--color-muted)]">
                    Strategy, media, design, funnels, content, and technology.
                  </p>
                </article>
                <article className="rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-[linear-gradient(135deg,rgba(74,67,242,0.08),rgba(255,255,255,0.92))] px-5 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_72px_rgba(15,23,42,0.09)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Unified delivery</p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-[var(--color-ink)]">Fewer handoffs</p>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--color-muted)]">
                    Cleaner brand consistency and a more dependable experience.
                  </p>
                </article>
                <article className="rounded-[26px] border border-[rgba(121,132,169,0.14)] bg-white px-5 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_72px_rgba(15,23,42,0.09)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Built to convert</p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-[var(--color-ink)]">Premium outcomes</p>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--color-muted)]">
                    Stronger positioning, campaign assets, and conversion paths.
                  </p>
                </article>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            {services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 0.04}
                className={serviceCardSpans[index] ?? "xl:col-span-4"}
              >
                {(() => {
                  const Icon = serviceIcons[index % serviceIcons.length];
                  return (
                <article
                  className="group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[28px] border border-[rgba(121,132,169,0.15)] bg-white shadow-[0_20px_64px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(74,67,242,0.22)] hover:shadow-[0_28px_84px_rgba(15,23,42,0.1)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(74,67,242,0.1),transparent_24%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1280px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,16,34,0.06),rgba(9,16,34,0.6))]" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.12] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur transition duration-300 group-hover:translate-y-0.5">
                      <Icon className="h-3 w-3" />
                      {service.shortLabel}
                    </div>
                  </div>
                  <div className="relative flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[14px] bg-[linear-gradient(135deg,#eef0ff,#f7f8ff)] text-[var(--color-accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition duration-300 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-4 max-w-[15ch] text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--color-ink)]">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[var(--color-muted)]">
                      {service.summary.split(".")[0]}.
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <ButtonLink href={`/services/${service.slug}`} variant="ghost" className="gap-2">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5" />
                      </ButtonLink>
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                        Premium capability
                      </span>
                    </div>
                  </div>
                </article>
                  );
                })()}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-divider relative overflow-hidden bg-[linear-gradient(180deg,#08132f_0%,#0f1f49_100%)] py-22 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(112,97,255,0.22),transparent_18%),radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.08),transparent_14%)]" />
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="How Aureliya Works"
              title="A four-step operating system that turns ambition into structured brand growth."
              description="Aureliya works like an integrated growth partner, aligning the strategy first, then shaping the creative and performance engine needed to scale with confidence."
              invert
              align="center"
            />
          </Reveal>
          <div className="relative mt-16">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.04),rgba(135,144,255,0.45),rgba(255,255,255,0.04))] lg:block" />
            <div className="pointer-events-none absolute left-0 right-0 top-0 hidden h-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.02),transparent)] lg:block" />
          <div className="grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05}>
                <article
                  className={`group relative h-full overflow-hidden rounded-[30px] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.05))] p-6 shadow-[0_22px_70px_rgba(2,8,24,0.22)] backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-white/[0.18] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.06))] hover:shadow-[0_30px_90px_rgba(2,8,24,0.28)] ${
                    index % 2 === 1 ? "lg:translate-y-8" : ""
                  }`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(112,97,255,0.18),transparent_28%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.42),transparent)] opacity-60" />
                  <div className="relative mb-6 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.48]">
                      {step.step}
                    </span>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition duration-300 group-hover:scale-105 group-hover:bg-white/[0.14]">
                      {index === 0 ? <Compass className="h-4 w-4" /> : index === 1 ? <Sparkles className="h-4 w-4" /> : index === 2 ? <GalleryVerticalEnd className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="relative">
                    <h3 className="text-[2rem] font-semibold tracking-[-0.03em] text-white">{step.title}</h3>
                    <p className="mt-5 text-base leading-8 text-white/[0.72]">{step.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          </div>
        </Container>
      </section>

      <section className="section-divider py-16">
        <Container>
          <Reveal>
            <TestimonialsSlider />
          </Reveal>
        </Container>
      </section>

      <section className="section-divider bg-[linear-gradient(180deg,#f4f6fb_0%,#eef2f9_100%)] py-22">
        <Container className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <Reveal>
            <div className="max-w-[34rem]">
              <SectionHeading
                eyebrow="FAQ"
                title="Questions clients ask before choosing a long-term growth partner."
                description="Use this section to remove friction early, create confidence, and make it easier for serious prospects to take the next step."
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-[28px] border border-[rgba(121,132,169,0.15)] bg-white shadow-[0_18px_56px_rgba(15,23,42,0.06)]">
              <div className="relative h-[220px]">
                <Image
                  src="/content/faq-trust-visual.png"
                  alt="Aureliya trust-building visual"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,58,0.04),rgba(7,22,58,0.4))]" />
              </div>
            </div>
            <div className="mt-6 rounded-[28px] bg-[linear-gradient(135deg,#17264a,#0d1633)] p-6 text-white shadow-[0_26px_76px_rgba(15,23,42,0.15)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.08] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/[0.74]">
                <MessagesSquare className="h-3.5 w-3.5" />
                Ready to scale
              </div>
              <h3 className="mt-4 text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em]">
                Build a stronger growth engine with one integrated team.
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/[0.72]">
                Use the contact form for detailed briefs, the assistant for quick qualification, and WhatsApp when you want direct access fast.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/[0.74]">
                  Faster qualification
                </span>
                <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/[0.74]">
                  Cleaner brief flow
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <FaqAccordion items={faqs} />
          </Reveal>
        </Container>
      </section>

      <section className="section-divider py-22">
        <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <Reveal>
            <div className="max-w-[32rem]">
              <SectionHeading
                eyebrow="Contact"
                title="Start the conversation with a clearer brief and faster qualification."
                description="Whether you need strategy, content, campaigns, production, funnels, or full-spectrum execution, Aureliya is structured to move quickly once the brief is clear."
              />
            </div>
            <div className="mt-6 grid gap-3">
              <div className="rounded-[22px] border border-[rgba(121,132,169,0.15)] bg-white p-4 text-sm leading-7 text-[var(--color-muted)] shadow-[0_14px_42px_rgba(15,23,42,0.05)]">
                Share the business goal, market context, and the kind of support you need. The Aureliya team can then shape the right mix of strategy, creative, media, and delivery.
              </div>
              <div className="rounded-[22px] border border-[rgba(121,132,169,0.15)] bg-[linear-gradient(135deg,rgba(74,67,242,0.06),rgba(255,255,255,0.94))] p-4 text-sm leading-7 text-[var(--color-muted)] shadow-[0_14px_42px_rgba(15,23,42,0.05)]">
                For faster conversations, use the floating assistant or direct WhatsApp route. For formal enquiries, send a full brief through the contact form.
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)] shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                  Faster response
                </span>
                <span className="inline-flex rounded-full border border-[rgba(121,132,169,0.14)] bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)] shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                  Premium onboarding
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm compact />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
