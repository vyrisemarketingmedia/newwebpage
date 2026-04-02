"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.question}
            className="group overflow-hidden rounded-[22px] border border-[rgba(121,132,169,0.15)] bg-white shadow-[0_14px_42px_rgba(15,23,42,0.05)] transition duration-300 hover:border-[rgba(74,67,242,0.2)] hover:shadow-[0_18px_52px_rgba(15,23,42,0.08)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
            >
              <span className="text-[0.97rem] font-semibold leading-7 text-[var(--color-ink)] sm:text-base">
                {item.question}
              </span>
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border transition ${
                  isOpen
                    ? "border-[rgba(74,67,242,0.25)] bg-[rgba(74,67,242,0.08)] text-[var(--color-accent)]"
                    : "border-[var(--color-border)] text-[var(--color-ink)] group-hover:border-[rgba(74,67,242,0.2)]"
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <div className="px-5 pb-5 text-sm leading-7 text-[var(--color-muted)] sm:px-6 sm:pb-6">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
