"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      className="fixed bottom-[4.95rem] right-4 z-40 inline-flex h-9 w-9 items-center justify-center rounded-[13px] border border-white/[0.12] bg-[#0f1a39] text-white shadow-[0_14px_28px_rgba(15,23,42,0.18)] transition duration-300 hover:-translate-y-1 lg:bottom-[5rem] lg:right-5"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  );
}
