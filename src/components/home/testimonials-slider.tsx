"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { testimonials } from "@/data/site";

export function TestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-[rgba(121,132,169,0.16)] bg-[linear-gradient(180deg,#fffdfa_0%,#ffffff_100%)] shadow-[0_24px_72px_rgba(15,23,42,0.08)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(74,67,242,0.06),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(214,169,79,0.08),transparent_22%)]" />
      <div className="relative grid gap-0 lg:grid-cols-[1.06fr_0.94fr]">
        <div className="flex flex-col justify-between p-6 sm:p-7 lg:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#d09a26]">
              Testimonials
            </p>
            <h3 className="mt-4 max-w-[14ch] font-serif text-[2rem] leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)] sm:text-[2.35rem]">
              Strong brands should feel reassuring before the first call.
            </h3>
            <p className="mt-4 max-w-[34rem] text-[0.96rem] leading-7 text-[var(--color-muted)]">
              Trust should be visible in the work, the presentation, and the client experience. This section is designed to make that confidence feel immediate.
            </p>
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
                className="rounded-[28px] border border-[rgba(121,132,169,0.12)] bg-[linear-gradient(180deg,#fdf7eb_0%,#fffdfa_100%)] p-5 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-6"
              >
                <blockquote className="max-w-[28ch] text-[1.24rem] leading-[1.65] tracking-[-0.022em] text-[var(--color-ink)] sm:text-[1.38rem]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <div className="mt-5">
                  <p className="text-base font-semibold text-[#d09a26]">{active.name}</p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{active.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`transition ${
                      activeIndex === index
                        ? "h-3 w-9 rounded-full bg-[#d09a26]"
                        : "h-3 w-3 rounded-full bg-[rgba(121,132,169,0.3)] hover:bg-[rgba(208,154,38,0.45)]"
                    }`}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) =>
                      current === 0 ? testimonials.length - 1 : current - 1,
                    )
                  }
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[rgba(121,132,169,0.18)] bg-white px-4 text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-[#d09a26] hover:text-[#d09a26]"
                >
                  <span className="mr-2 text-sm font-medium">Prev</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) => (current + 1) % testimonials.length)
                  }
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[rgba(121,132,169,0.18)] bg-white px-4 text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-[#d09a26] hover:text-[#d09a26]"
                >
                  <span className="mr-2 text-sm font-medium">Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-[260px] overflow-hidden lg:min-h-[100%]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.image}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,38,0.08),rgba(8,15,38,0.22))]" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
