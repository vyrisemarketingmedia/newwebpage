import Link from "next/link";
import { MessageCircleMore } from "lucide-react";

import { buildWhatsAppHref, siteConfig } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <>
      <Link
        href={buildWhatsAppHref("Hello Aureliya, I would like to discuss a project on WhatsApp.")}
        target={siteConfig.whatsappNumber ? "_blank" : undefined}
        rel={siteConfig.whatsappNumber ? "noreferrer" : undefined}
        className="group fixed right-0 top-[43%] z-[55] hidden -translate-y-1/2 items-center overflow-hidden rounded-l-[16px] border border-r-0 border-white/[0.16] bg-[linear-gradient(135deg,#25d366,#14a856)] text-white shadow-[0_16px_40px_rgba(16,185,129,0.22)] transition duration-300 hover:translate-x-0 lg:inline-flex"
        aria-label="Open WhatsApp"
      >
        <span className="flex h-[148px] w-[38px] flex-col items-center justify-center gap-1.5">
          <MessageCircleMore className="h-3.5 w-3.5" />
          <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
            WhatsApp
          </span>
        </span>
      </Link>

      <Link
        href={buildWhatsAppHref("Hello Aureliya, I would like to discuss a project on WhatsApp.")}
        target={siteConfig.whatsappNumber ? "_blank" : undefined}
        rel={siteConfig.whatsappNumber ? "noreferrer" : undefined}
        className="group fixed bottom-[5.35rem] right-5 z-[55] inline-flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/[0.14] bg-[linear-gradient(135deg,#25d366,#14a856)] text-white shadow-[0_20px_48px_rgba(16,185,129,0.22)] transition duration-300 hover:-translate-y-1 lg:hidden"
        aria-label="Open WhatsApp"
      >
        <MessageCircleMore className="h-5 w-5" />
      </Link>
    </>
  );
}
