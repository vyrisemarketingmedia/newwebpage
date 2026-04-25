import Image from "next/image";
import {
  ArrowRight,
  Compass,
  Cpu,
  Film,
  GalleryVerticalEnd,
  Gauge,
  Layers3,
  Palette,
  PenSquare,
  Sparkles,
  Users,
} from "lucide-react";

import { PageHero } from "@/components/marketing/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps, services } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore the Aureliya service stack across strategy, paid media, video, branding, content, influencer marketing, websites, and digital innovation.",
  path: "/services",
});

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

const processIcons = [Compass, Layers3, GalleryVerticalEnd, ArrowRight];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Integrated service lines built to sharpen positioning, improve demand, and scale execution."
        description="Aureliya combines strategy, performance, content, production, branding, and digital systems into one premium growth stack designed to move brands faster and more coherently."
      />

      <section className="section-padding">
        <Container className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Service overview"
                title="Choose a focused capability or build a full growth engine under one partner."
                description="The Services page should feel easier to scan than before. This layout is tighter, more aligned, and built around premium capability cards instead of oversized stacked content."
              />
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    eyebrow: "09",
                    title: "Integrated capabilities",
                    description: "Strategy, content, design, production, websites, media, and digital systems.",
                  },
                  {
                    eyebrow: "One partner",
                    title: "Premium continuity",
                    description: "Fewer handoffs, stronger quality control, and cleaner execution rhythm.",
                  },
                  {
                    eyebrow: "Built to scale",
                    title: "From clarity to rollout",
                    description: "Structured for startups, founder-led brands, and larger business teams.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[28px] border border-[rgba(121,132,169,0.14)] bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_72px_rgba(15,23,42,0.09)]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      {item.eyebrow}
                    </p>
                    <p className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];

              return (
                <Reveal key={service.slug} delay={index * 0.04}>
                  <article className="group flex h-full min-h-[470px] flex-col overflow-hidden rounded-[30px] border border-[rgba(121,132,169,0.14)] bg-white shadow-[0_22px_70px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(74,67,242,0.22)] hover:shadow-[0_32px_90px_rgba(15,23,42,0.1)]">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,16,34,0.08),rgba(9,16,34,0.52))]" />
                      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.12] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
                        <Icon className="h-3.5 w-3.5" />
                        {service.shortLabel}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#eef0ff,#f7f8ff)] text-[var(--color-accent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition duration-300 group-hover:scale-105">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                      </div>

                      <h2 className="mt-5 text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--color-ink)]">
                        {service.title}
                      </h2>
                      <p className="mt-4 flex-1 text-sm leading-7 text-[var(--color-muted)] sm:text-[15px]">
                        {service.summary}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-4">
                        <ButtonLink href={`/services/${service.slug}`} variant="ghost" className="gap-2 whitespace-nowrap">
                          Learn more
                          <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5" />
                        </ButtonLink>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                          Premium capability
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-padding relative overflow-hidden bg-[linear-gradient(180deg,#08132f_0%,#0f1f49_100%)] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(112,97,255,0.18),transparent_18%),radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.08),transparent_14%)]" />
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Delivery flow"
              title="A structured process makes premium work feel more dependable."
              description="The larger the service mix, the more important alignment becomes. These steps position Aureliya as a clear, organized partner rather than a scattered vendor network."
              invert
              align="center"
            />
          </Reveal>

          <div className="relative mt-12 grid gap-6 lg:grid-cols-4">
            <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.05),rgba(255,255,255,0.3),rgba(255,255,255,0.05))] lg:block" />
            {processSteps.map((step, index) => {
              const Icon = processIcons[index % processIcons.length];
              return (
                <Reveal key={step.step} delay={index * 0.06}>
                  <article className="relative rounded-[28px] border border-white/[0.1] bg-white/[0.06] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.08]">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/[0.58]">
                      {step.step}
                    </p>
                    <div className="mt-5 inline-flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/[0.1] text-white shadow-[0_12px_30px_rgba(7,15,35,0.18)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/[0.72]">{step.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
