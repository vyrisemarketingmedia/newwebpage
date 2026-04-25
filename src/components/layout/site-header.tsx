"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigationLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className={`border-b bg-[rgba(248,246,241,0.95)] backdrop-blur-xl transition-all duration-300 ${
        compact
          ? "border-[rgba(170,178,198,0.16)] shadow-[0_14px_36px_rgba(12,18,32,0.08)]"
          : "border-[rgba(170,178,198,0.12)] shadow-[0_12px_34px_rgba(12,18,32,0.06)]"
      }`}
    >
      <Container>
        <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${compact ? "py-2.5" : "py-3"}`}>
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center gap-3 rounded-[18px] border border-[#dcd7cb] bg-[linear-gradient(180deg,#ffffff,#f7f4ee)] px-3 py-2 shadow-[0_10px_24px_rgba(12,18,32,0.05)] sm:px-3.5">
              <div className="relative h-[52px] w-[52px] overflow-hidden rounded-[15px] border border-[rgba(184,134,23,0.18)] bg-[#06153a] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[58px] sm:w-[58px]">
                <Image
                  src="/content/Aureliya Logo with bg.jpeg"
                  alt="Aureliya logo"
                  fill
                  priority
                  sizes="58px"
                  className="object-cover object-[center_10%]"
                />
              </div>
              <div className="hidden min-w-0 sm:block">
                <p className="text-[1.05rem] font-semibold uppercase tracking-[0.14em] text-[#0d1d46]">
                  Aureliya
                </p>
                <p className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-[#8c6a19]">
                  Marketing Media
                </p>
              </div>
            </div>
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
            <nav className="flex w-full max-w-[1120px] items-center justify-center rounded-full border border-[#d8d4c8] bg-white px-8 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_20px_rgba(12,18,32,0.04)]">
              <div className="flex items-center gap-8 xl:gap-10">
                {navigationLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href || pathname.startsWith(`${link.href}/`);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                        className={`group relative py-2 text-[0.98rem] font-semibold tracking-[0.01em] transition ${
                        isActive ? "text-[#13244a]" : "text-[#43506b] hover:text-[#13244a]"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px bg-[linear-gradient(90deg,#b88617,#f2c55f)] transition duration-300 ${
                          isActive ? "scale-x-100" : "origin-left scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </nav>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-[#d8d4c8] bg-white px-5 py-3 text-sm font-semibold text-[#17264a] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(20,31,60,0.08)]"
            >
              Login
            </Link>
            <ButtonLink href="/contact" className="rounded-full !px-6 !py-3 gap-2">
              Work With Aureliya
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[#d6d3c7] bg-white text-[#17264a] shadow-[0_10px_24px_rgba(20,31,60,0.06)] lg:hidden"
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="grid gap-3 border-t border-[#e3dfd5] pb-4 pt-4 lg:hidden"
            >
              {navigationLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname.startsWith(`${link.href}/`);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-[18px] border px-4 py-3 text-sm font-medium shadow-[0_10px_24px_rgba(20,31,60,0.04)] ${
                      isActive
                        ? "border-[rgba(74,67,242,0.28)] bg-[var(--color-soft)] text-[var(--color-accent)]"
                        : "border-[#d9d8d0] bg-white text-[#17264a]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <Link
                  href="/login"
                  className="rounded-[18px] border border-[#d9d8d0] bg-white px-4 py-3 text-center text-sm font-semibold text-[#17264a]"
                >
                  Login
                </Link>
                <ButtonLink href="/contact" className="w-full justify-center gap-2">
                  Work With Aureliya
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </header>
  );
}
