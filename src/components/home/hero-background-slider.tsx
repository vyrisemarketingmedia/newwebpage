"use client";

import { useEffect, useState } from "react";

import { heroSlides } from "@/data/site";

const slideBackgrounds = [
  "radial-gradient(circle at 18% 20%, rgba(124,115,255,0.45), transparent 24%), radial-gradient(circle at 80% 16%, rgba(255,255,255,0.12), transparent 18%), linear-gradient(135deg, #071747 0%, #0b1d5b 52%, #16193d 100%)",
  "radial-gradient(circle at 80% 24%, rgba(124,115,255,0.38), transparent 24%), radial-gradient(circle at 16% 74%, rgba(56,189,248,0.14), transparent 22%), linear-gradient(135deg, #08142d 0%, #0f2f66 48%, #1b1c4f 100%)",
  "radial-gradient(circle at 50% 20%, rgba(124,115,255,0.36), transparent 20%), radial-gradient(circle at 22% 82%, rgba(255,255,255,0.08), transparent 18%), linear-gradient(135deg, #061430 0%, #14204d 52%, #111938 100%)",
];

export function HeroBackgroundSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              activeIndex === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ background: slideBackgrounds[index % slideBackgrounds.length] }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-8 bottom-8 z-20 flex gap-2">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.eyebrow}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              activeIndex === index
                ? "w-16 bg-white"
                : "w-8 bg-white/[0.28]"
            }`}
          />
        ))}
      </div>
    </>
  );
}
