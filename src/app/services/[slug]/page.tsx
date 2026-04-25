import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  BriefcaseBusiness,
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
import { services } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const iconMap = {
  "brand-growth-strategy": Compass,
  "performance-marketing": Gauge,
  "video-production": Film,
  "video-editing-design": Sparkles,
  "influencer-marketing": Users,
  "company-branding": Palette,
  "website-funnel-building": GalleryVerticalEnd,
  "content-writing": PenSquare,
  "technology-innovation": Cpu,
} as const;

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return buildMetadata({
      title: "Service",
      description: "Aureliya service page",
      path: "/services",
    });
  }

  return buildMetadata({
    title: service.shortLabel,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.slug as keyof typeof iconMap] ?? Layers3;
  const videoCoverSrc =
    service.slug === "brand-growth-strategy"
      ? "/content/service-brand-growth-strategy-video-cover.png"
      : service.image;

  return (
    <>
      <PageHero eyebrow={service.shortLabel} title={service.title} description={service.summary} />

      <section className="section-padding">
        <Container className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <Reveal>
            <div className="glass-card overflow-hidden p-4 sm:p-5">
              <div className="relative min-h-[420px] overflow-hidden rounded-[30px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.06),rgba(8,23,71,0.5))]" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
                  <Icon className="h-3.5 w-3.5" />
                  {service.shortLabel}
                </div>
                <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-3">
                  {service.outcomes.map((outcome) => (
                    <article
                      key={outcome}
                      className="rounded-[20px] border border-white/12 bg-white/10 px-4 py-3 text-white backdrop-blur"
                    >
                      <p className="text-sm leading-6 text-white/88">{outcome}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Overview"
                title="A richer service page helps Aureliya sell the work with more clarity."
                description={service.excerpt}
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    label: "Capability",
                    value: service.shortLabel,
                    icon: Icon,
                  },
                  {
                    label: "Delivery model",
                    value: "Premium, integrated, scalable",
                    icon: Layers3,
                  },
                  {
                    label: "Best for",
                    value: "Brands that need clearer execution",
                    icon: BriefcaseBusiness,
                  },
                ].map((item) => {
                  const MetricIcon = item.icon;
                  return (
                    <article
                      key={item.label}
                      className="rounded-[24px] border border-[var(--color-border)] bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.05)]"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-soft)] text-[var(--color-accent)]">
                        <MetricIcon size={17} />
                      </span>
                      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-base font-semibold leading-7 text-[var(--color-ink)]">
                        {item.value}
                      </p>
                    </article>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[30px] bg-[linear-gradient(145deg,rgba(8,23,71,0.96),rgba(26,33,77,0.88))] p-7 text-white shadow-[0_28px_70px_rgba(8,23,71,0.2)]">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/[0.62]">
                  Outcome focus
                </p>
                <div className="mt-5 grid gap-3">
                  {service.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="rounded-2xl border border-white/[0.1] bg-white/[0.06] px-4 py-3 text-sm text-white/[0.82]"
                    >
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding bg-[var(--color-surface)]">
        <Container className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Deliverables"
                title="What this engagement can include"
                description="Each service page now presents deliverables in a cleaner premium structure so it feels more like a real service proposal and less like a placeholder list."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((deliverable) => (
                  <div
                    key={deliverable}
                    className="rounded-[24px] border border-[var(--color-border)] bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.05)]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-soft)] text-[var(--color-accent)]">
                        <BadgeCheck size={15} />
                      </span>
                      <p className="text-sm leading-7 text-[var(--color-ink)]">{deliverable}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-card overflow-hidden p-4 sm:p-5">
              <div className="grid gap-4">
                <div className="relative min-h-[250px] overflow-hidden rounded-[28px]">
                  <Image
                    src={service.image}
                    alt={`${service.shortLabel} showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.06),rgba(8,23,71,0.48))]" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88 backdrop-blur">
                      <Sparkles size={14} />
                      Showcase direction
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {service.featuredFormats.map((format, index) => (
                    <article
                      key={format}
                      className="rounded-[24px] border border-[var(--color-border)] bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.05)]"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                        Visual {index + 1}
                      </p>
                      <p className="mt-3 text-base font-semibold leading-7 text-[var(--color-ink)]">{format}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Image showcase"
                title={service.mediaTitle}
                description={service.mediaDescription}
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.featuredFormats.map((format, index) => (
                  <article
                    key={format}
                    className="overflow-hidden rounded-[26px] border border-[var(--color-border)] bg-white shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
                  >
                    <div className="relative h-40">
                      <Image
                        src={service.image}
                        alt={`${service.shortLabel} visual ${index + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 24vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.08),rgba(8,23,71,0.48))]" />
                    </div>
                    <div className="p-5">
                      <p className="text-base font-semibold text-[var(--color-ink)]">{format}</p>
                      <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                        Use this panel to replace with final stills, design frames, or approved campaign imagery.
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <SectionHeading
                eyebrow="Video showcase"
                title="Dedicated section for campaign reels, shoot highlights, and client-facing previews"
                description="The client asked for stronger video presentation inside each service page. This section now feels more like a premium media block and is ready for future embeds or hosted previews."
              />
              <div className="mt-8 rounded-[30px] bg-[linear-gradient(145deg,rgba(8,23,71,0.96),rgba(26,33,77,0.88))] p-5 text-white shadow-[0_28px_70px_rgba(8,23,71,0.2)]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/[0.62]">
                    Featured video placeholder
                  </p>
                  <span className="rounded-full border border-white/[0.12] bg-white/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
                    Replace later
                  </span>
                </div>
                <div className="mt-5 overflow-hidden rounded-[26px] border border-white/[0.1]">
                  <div className="relative h-[260px]">
                    <Image
                      src={videoCoverSrc}
                      alt={`${service.shortLabel} video cover`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,71,0.08),rgba(8,23,71,0.6))]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex max-w-xs flex-col items-center gap-4 text-center">
                        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.12] text-xl">
                          ▶
                        </span>
                        <p className="text-sm leading-7 text-white/[0.78]">
                          Embed a reel, campaign cut, podcast preview, or production film here for this service.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Ad reel", "Case-study preview"].map((item) => (
                    <div
                      key={item}
                      className="rounded-[20px] border border-white/[0.1] bg-white/[0.06] px-4 py-3 text-sm text-white/[0.8]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Next step"
              title="Turn this service into a scoped, premium engagement."
              description="These upgraded service pages now support better sales conversations, stronger portfolio expansion, and more confidence for potential clients."
              align="center"
            />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/portfolio" variant="ghost">
                View portfolio
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
