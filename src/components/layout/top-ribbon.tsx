import Link from "next/link";
import { AtSign, BriefcaseBusiness, CirclePlay, Mail, MapPin, Phone, Sparkles } from "lucide-react";

import { siteConfig, socialPlatforms } from "@/data/site";
import { Container } from "@/components/ui/container";

export function TopRibbon({ collapsed = false }: { collapsed?: boolean }) {
  const iconMap = {
    Instagram: AtSign,
    YouTube: CirclePlay,
    LinkedIn: BriefcaseBusiness,
  } as const;

  return (
    <div
      className={`overflow-hidden border-b border-white/[0.06] bg-[linear-gradient(90deg,rgba(8,18,44,0.92),rgba(12,23,58,0.88),rgba(17,25,56,0.92))] backdrop-blur-xl transition-all duration-300 ${
        collapsed ? "max-h-0 border-b-0 opacity-0" : "max-h-16 opacity-100"
      }`}
    >
      <Container>
        <div className="flex min-h-10 flex-col gap-2 py-2 text-[11px] text-white/[0.72] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.06] px-3 py-1 font-semibold uppercase tracking-[0.16em] text-white/[0.88] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <MapPin className="h-3.5 w-3.5" />
              {siteConfig.location}
            </span>
            <Link
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-white/[0.82] transition hover:bg-white/[0.1]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="font-medium">{siteConfig.phone}</span>
            </Link>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-white/[0.82] transition hover:bg-white/[0.1]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className="font-medium">{siteConfig.email}</span>
            </Link>
          </div>

          <div className="hidden items-center gap-2 text-white/[0.6] xl:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-[#7a70ff]" />
            <span>Creative strategy, media, and technology built for brands ready to scale.</span>
          </div>

          <div className="flex items-center gap-2">
            {socialPlatforms.map((platform) => {
              const Icon = iconMap[platform.label as keyof typeof iconMap];
              return (
                <Link
                  key={platform.label}
                  href={platform.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[14px] border border-white/[0.1] bg-white/[0.05] px-3 py-2 text-white/[0.84] transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12]"
                  aria-label={platform.label}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden text-[11px] font-semibold tracking-[0.04em] sm:inline">
                    {platform.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}
