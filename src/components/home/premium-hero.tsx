"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CirclePlay, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

import { heroSlides, heroStats } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

export function PremiumHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  const active = heroSlides[activeIndex];
  const rightColumnVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: "easeOut",
        delayChildren: 0.1,
        staggerChildren: 0.08,
      },
    },
  } as const;
  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  } as const;
  const statHover = {
    y: -6,
    scale: 1.02,
    boxShadow: "0 22px 58px rgba(7,15,35,0.22)",
  } as const;

  return (
    <div className="relative overflow-hidden rounded-[36px] border border-white/[0.08] bg-[#071633] shadow-[0_40px_120px_rgba(7,15,35,0.28)]">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.image}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={active.image}
              alt={active.title}
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 92vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,26,0.82)_0%,rgba(7,15,35,0.64)_45%,rgba(8,17,39,0.48)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_26%,rgba(95,86,255,0.24),transparent_22%),radial-gradient(circle_at_82%_20%,rgba(255,255,255,0.1),transparent_16%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,52px_52px,52px_52px]" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 grid gap-10 px-6 py-9 lg:grid-cols-[1.02fr_0.98fr] lg:items-end lg:px-10 lg:py-12">
        <motion.div
          key={active.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/[0.82] backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {active.eyebrow}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: "easeOut", delay: 0.05 }}
            className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[0.96] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.2rem]"
          >
            {active.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: "easeOut", delay: 0.11 }}
            className="mt-5 max-w-xl text-base leading-7 text-white/[0.76] sm:text-lg"
          >
            {active.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.16 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/contact" className="!bg-white !text-[#0d1733] hover:!bg-[#eef2ff]">
              {active.ctaPrimary}
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" className="gap-2">
              <CirclePlay className="h-4 w-4" />
              {active.ctaSecondary}
            </ButtonLink>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.22 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <motion.span
              whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,0.12)" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.06] px-4 py-2 text-sm text-white/[0.8]"
            >
              <TrendingUp className="h-4 w-4" />
              Growth systems
            </motion.span>
            <motion.span
              whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,0.12)" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.06] px-4 py-2 text-sm text-white/[0.8]"
            >
              <Sparkles className="h-4 w-4" />
              Premium creative
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={rightColumnVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                whileHover={statHover}
                className={`rounded-[26px] border border-white/[0.1] bg-white/[0.08] p-4 backdrop-blur ${
                  index === 2 ? "sm:col-span-1" : ""
                }`}
              >
                <p className="text-3xl font-semibold tracking-[-0.04em] text-white">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/[0.72]">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_0.88fr]">
            <motion.div
              variants={cardVariants}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6.8, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
              whileHover={{ y: -4, boxShadow: "0 18px 48px rgba(7,15,35,0.18)" }}
              className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-white/[0.08] p-5 backdrop-blur"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)]" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.58]">
                Strategic stack
              </p>
              <h2 className="mt-3 text-[2rem] font-semibold leading-tight text-white">
                Strategy, media, brand, performance, and technology aligned under one growth partner.
              </h2>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/[0.72]">
                <ArrowUpRight className="h-4 w-4" />
                Premium execution without scattered vendors
              </div>
            </motion.div>
            <motion.div
              variants={cardVariants}
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 6.2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
              whileHover={{ y: -4, boxShadow: "0 18px 48px rgba(7,15,35,0.18)" }}
              className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.05))] p-5 backdrop-blur"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.42),transparent)]" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.58]">
                Active slide
              </p>
              <p className="mt-3 text-lg font-semibold leading-8 text-white">
                {active.eyebrow}
              </p>
              <div className="mt-5 flex gap-2">
                {heroSlides.map((slide, index) => (
                  <motion.button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === index ? "w-12 bg-white" : "w-4 bg-white/[0.28]"
                    }`}
                    animate={activeIndex === index ? { opacity: [0.8, 1, 0.8] } : { opacity: 1 }}
                    transition={activeIndex === index ? { duration: 1.8, repeat: Number.POSITIVE_INFINITY } : { duration: 0.2 }}
                    aria-label={`Show hero slide ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
