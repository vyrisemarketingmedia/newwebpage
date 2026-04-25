import { PageHero } from "@/components/marketing/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { collaborations, portfolioProjects } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Explore Aureliya collaborations, featured work categories, and portfolio-ready project highlights.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected collaborations and showcase-ready work highlights."
        description="The client asked for a dedicated portfolio page, so the site now has a proper place to feature brands, media direction, campaign work, and future case studies."
      />

      <section className="section-padding">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Collaborations"
              title="Recognizable names that strengthen trust on first visit."
              description="These collaboration entries come from the client document and give the website much stronger credibility than the original version."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {collaborations.map((brand) => (
              <Reveal key={brand}>
                <div className="glass-card p-6 text-center text-lg font-semibold text-[var(--color-ink)]">
                  {brand}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[var(--color-surface)]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Featured categories"
              title="A flexible portfolio system ready for future media uploads and case studies."
              description="Even before final visuals are added, the website now has a premium structure for presenting work across sectors and campaign types."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {portfolioProjects.map((project, index) => (
              <Reveal key={project.name}>
                <article className="glass-card overflow-hidden p-0">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,16,34,0.08),rgba(9,16,34,0.42))]" />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                        {project.name}
                      </h2>
                      <span className="rounded-full bg-[var(--color-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--color-accent)]">
                      {project.category}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                      {project.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Next additions"
              title="This page is ready for case studies, reel embeds, and campaign image galleries."
              description="Once the client provides final portfolio assets, each collaboration card can expand into deeper work showcases without redesigning the site."
              align="center"
            />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact">Discuss a project</ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                Explore services
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
