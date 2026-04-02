"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { TopRibbon } from "@/components/layout/top-ribbon";

export function HeaderShell() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <TopRibbon collapsed={isScrolled} />
        <SiteHeader compact={isScrolled} />
      </div>
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ height: isScrolled ? 68 : 108 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="shrink-0"
      />
    </>
  );
}
