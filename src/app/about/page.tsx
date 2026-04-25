import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Compass,
  Layers3,
  MapPin,
  Sparkles,
} from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  aboutPrinciples,
  collaborations,
  contactDetails,
  industries,
  services,
} from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Learn how Aureliya Marketing Media combines clarity, creativity, and execution to help brands grow with purpose.",
  path: "/about",
});

const storyPillars = [
  {
    title: "Integrated delivery",
    description:
      "Strategy, content, campaigns, websites, and production aligned under one sharper growth system.",
    icon: Layers3,
  },
  {
    title: "Premium presentation",
    description:
      "Every touchpoint is built to look more credible, polished, and client-ready before scale begins.",
    icon: Sparkles,
  },
  {
    title: "Business-first execution",
    description:
      "The work is measured by clarity, quality, and demand generation, not activity for its own sake.",
    icon: Compass,
  },
];

const aboutSignals = [
  {
    label: "Collaboration network",
    value: "07+",
    note: "Recognizable collaboration names already reflected in the Aureliya portfolio and deck.",
  },
  {
    label: "Core capabilities",
    value: `${services.length}`,
    note: "Strategy, branding, production, websites, campaigns, and content under one team.",
  },
  {
    label: "Operating base",
    value: "Bengaluru",
    note: "Positioned as a premium Bangalore-based creative and growth partner.",
  },
];

const showcaseRows = [
  {
    eyebrow: "Brand systems",
    title: "Built for brands that need stronger positioning, cleaner identity, and more confidence.",
    description:
      "Aureliya was created to remove the disconnect between strategic thinking and actual delivery. Instead of splitting direction, design, campaigns, and digital execution across different vendors, the company brings them together into one more coordinated system.",
    image: "/content/about-brand-systems.png",
    imageAlt: "Premium branding collateral and stationery displayed on a dark surface.",
    points: [
      "Clearer brand architecture before scale decisions are made",
      "Premium presentation across web, content, and campaigns",
      "More confidence for founders, marketing teams, and enterprise stakeholders",
    ],
  },
  {
    eyebrow: "Creative operations",
    title: "A modern growth partner across content, media, and digital execution.",
    description:
      "From creative reviews and campaign planning to production, websites, funnels, content writing, and performance-led systems, Aureliya helps businesses move faster without lowering quality or fragmenting communication.",
    image: "/content/about-team-creative-review.png",
    imageAlt: "Premium creative team reviewing campaign and digital assets together.",
    points: [
      "Creative, technical, and campaign support in one retained relationship",
      "More aligned assets between ad performance and brand storytelling",
      "Less friction for teams that need premium output without multiple handoffs",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Aureliya"
        title="Where strategy, media, and brand execution move in one direction."
        description="Aureliya Marketing Media exists for businesses that want sharper positioning, cleaner execution, and a more premium presence across campaigns, content, and digital experiences."
      />

      <section className="section-padding">
        <Container className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
          <Reveal>
            <div className="max-w-2xl">
              <SectionHeading
                eyebrow="Our story"
                title="Built to create business momentum, not just online activity."
                description="The core Aureliya story is simple: too many brands were getting content, strategy, and campaigns in fragments. This page reframes that into a stronger brand narrative around clarity, consistency, and integrated execution."
              />

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {storyPillars.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} delay={index * 0.06}>
                      <article className="glass-card h-full p-5 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#4a43f2,#253c9e)] text-white shadow-[0_14px_38px_rgba(74,67,242,0.24)]">
                          <Icon size={18} />
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-[var(--color-ink)]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                          {item.description}
                        </p>
                      </article>
                    </Reveal>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/contact">Work with Aureliya</ButtonLink>
                <ButtonLink href="/portfolio" variant="ghost">
                  View portfolio
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[470px] overflow-hidden rounded-[34px] border border-[var(--color-border)] bg-white shadow-[0_28px_90px_rgba(15,23,42,0.1)]">
                <Image
                  src="/content/about-hero-brand-story.png"
                  alt="Premium brand story image for Aureliya"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.08),rgba(8,23,71,0.38))]" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur">
                  <Sparkles size={14} />
                  Premium brand story
                </div>
              </div>

              <div className="grid gap-4">
                <article className="rounded-[28px] bg-[linear-gradient(145deg,rgba(8,23,71,0.96),rgba(26,33,77,0.88))] p-6 text-white shadow-[0_28px_70px_rgba(8,23,71,0.2)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/65">
                    Vision
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight">
                    Become the growth partner brands trust for clarity, creativity, and scale.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/70">
                    Aureliya aims to build stronger brand systems across strategy, production, campaigns, and digital delivery.
                  </p>
                </article>

                <article className="relative min-h-[220px] overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white shadow-[0_22px_70px_rgba(15,23,42,0.08)]">
                  <Image
                    src="/content/about-growth-ops.png"
                    alt="Premium growth and campaign operations workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 20vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.08),rgba(8,23,71,0.44))]" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-[22px] bg-white/10 p-4 backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/72">
                      Mission
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/88">
                      Help businesses grow with result-driven strategy, premium creative output, and better execution systems.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding bg-[var(--color-surface)]">
        <Container className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <Reveal>
            <div className="glass-card overflow-hidden">
              <div className="relative min-h-[340px]">
                <Image
                  src="/content/about-collaboration-strip.png"
                  alt="Premium collaboration showcase visual"
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.08),rgba(8,23,71,0.55))]" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur">
                  <BriefcaseBusiness size={14} />
                  Trusted collaborations
                </div>
                <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-3">
                  {aboutSignals.map((item) => (
                    <article
                      key={item.label}
                      className="rounded-[20px] border border-white/12 bg-white/10 px-4 py-3 text-white backdrop-blur"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/66">
                        {item.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="Trusted collaborations"
              title="Brand names that strengthen authority before the first conversation."
              description="Yes, a collaboration slider belongs well on the About page. It adds fast trust proof, keeps the page visually active, and communicates category breadth without creating another heavy content block."
            />

            <div className="mt-8 glass-card overflow-hidden py-5">
              <div className="about-marquee-track">
                {[...collaborations, ...collaborations].map((brand, index) => (
                  <div
                    key={`${brand}-${index}`}
                    className="mx-3 inline-flex min-w-max items-center gap-3 rounded-full border border-[var(--color-border)] bg-white px-5 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-soft)] text-[var(--color-accent)]">
                      <BriefcaseBusiness size={16} />
                    </span>
                    <span className="text-sm font-semibold tracking-[0.04em] text-[var(--color-ink)]">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="space-y-8">
          {showcaseRows.map((row, index) => (
            <div
              key={row.title}
              className={`grid gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:items-center ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : ""
              }`}
            >
              <Reveal>
                <div className="relative min-h-[340px] overflow-hidden rounded-[34px] border border-[var(--color-border)] bg-white shadow-[0_28px_90px_rgba(15,23,42,0.1)]">
                  <Image
                    src={row.image}
                    alt={row.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.05),rgba(8,23,71,0.42))]" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur">
                      <BadgeCheck size={14} />
                      Client-ready presentation
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur">
                      <Building2 size={14} />
                      Multi-capability delivery
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="glass-card p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                    {row.eyebrow}
                  </p>
                  <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                    {row.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
                    {row.description}
                  </p>

                  <div className="mt-7 grid gap-3">
                    {row.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 rounded-[22px] border border-[var(--color-border)] bg-white px-4 py-3.5"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-soft)] text-[var(--color-accent)]">
                          <ArrowRight size={15} />
                        </span>
                        <p className="text-sm leading-7 text-[var(--color-ink)]">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <section className="section-padding bg-[var(--color-surface)]">
        <Container className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Operating principles"
                title="The values behind how Aureliya builds trust, content, and growth systems."
                description="This part of the page should feel cleaner and more direct than before: better alignment, tighter spacing, and principles that are easier to scan and understand."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {aboutPrinciples.map((item, index) => {
                  const icons = [Compass, Sparkles, Layers3];
                  const Icon = icons[index] ?? Compass;

                  return (
                    <Reveal key={item.title} delay={index * 0.06}>
                      <article className="rounded-[24px] border border-[var(--color-border)] bg-white p-5 transition duration-300 hover:-translate-y-1.5 hover:border-[color:rgba(74,67,242,0.25)]">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#4a43f2,#273fba)] text-white shadow-[0_18px_42px_rgba(74,67,242,0.22)]">
                          <Icon size={18} />
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-[var(--color-ink)]">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                          {item.description}
                        </p>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Brand fit"
                title="Built for ambitious teams that want one sharper partner."
                description="Aureliya is best suited to teams that want stronger strategic alignment, premium execution, and less fragmentation between brand, content, campaigns, and digital delivery."
              />

              <div className="mt-8 flex flex-wrap gap-3">
                {industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
                  >
                    {industry}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-4">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-[24px] border border-[var(--color-border)] bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.05)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-soft)] text-[var(--color-accent)]">
                        {detail.label.includes("Location") ? (
                          <MapPin size={17} />
                        ) : detail.label.includes("Phone") ? (
                          <BriefcaseBusiness size={17} />
                        ) : (
                          <BadgeCheck size={17} />
                        )}
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                          {detail.label}
                        </p>
                        <p className="mt-1 text-lg font-semibold text-[var(--color-ink)]">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{detail.hint}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/portfolio">Explore portfolio</ButtonLink>
                <ButtonLink href="/contact" variant="ghost">
                  Start a conversation
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
