import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden px-3 pt-6 sm:px-5">
      <Container className="hero-panel">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(122,112,255,0.25),transparent_18%),radial-gradient(circle_at_15%_78%,rgba(255,255,255,0.08),transparent_20%)]" />
        <div className="relative z-10 max-w-3xl py-16 sm:py-24">
          <span className="inline-flex rounded-full border border-white/[0.16] bg-white/[0.1] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.8]">
            {eyebrow}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/[0.76]">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start your project</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
