import Link from "next/link";
import { BriefcaseBusiness, Camera, Play } from "lucide-react";

import { footerLinks, siteConfig, socialPlatforms } from "@/data/site";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const iconMap = {
    Instagram: Camera,
    YouTube: Play,
    LinkedIn: BriefcaseBusiness,
  } as const;

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#0d1735_0%,#101f43_100%)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(92,79,255,0.18),transparent_24%),radial-gradient(circle_at_92%_16%,rgba(255,255,255,0.08),transparent_16%)]" />
      <Container className="relative py-8 sm:py-9">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr_0.9fr] lg:items-start">
          <div className="max-w-sm">
            <span className="inline-flex rounded-full border border-[#324671] bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#f0b43f]">
              Aureliya
            </span>
            <p className="mt-4 text-[1.1rem] font-semibold leading-8 text-white">
              Strategic marketing media for brands that want sharper positioning and stronger demand.
            </p>
            <p className="mt-3 text-sm leading-7 text-white/[0.7]">
              Strategy, content, performance, production, and technology aligned under one premium growth partner.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f0b43f]">
              Quick links
            </h3>
            <div className="mt-4 grid gap-2.5">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/[0.74] transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f0b43f]">
                Core services
              </h3>
              <div className="mt-4 grid gap-2.5">
                {footerLinks.services.slice(0, 5).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/[0.74] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-sm">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f0b43f]">
              Contact
            </h3>
            <div className="mt-4 grid gap-2 text-sm text-white/[0.74]">
              <p>{siteConfig.email}</p>
              <p>{siteConfig.phone}</p>
              <p>{siteConfig.location}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialPlatforms.map((platform) => {
                const Icon = iconMap[platform.label as keyof typeof iconMap];
                return (
                  <Link
                    key={platform.label}
                    href={platform.href}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[14px] border border-white/[0.1] bg-white/[0.05] text-white transition hover:-translate-y-0.5 hover:bg-white/[0.1]"
                    aria-label={platform.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.08] pt-4 text-sm text-white/[0.56] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 Aureliya. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS, and Supabase for Vercel deployment.</p>
        </div>
      </Container>
    </footer>
  );
}
