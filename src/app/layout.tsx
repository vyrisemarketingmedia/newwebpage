import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { HeaderShell } from "@/components/layout/header-shell";
import { ChatbotWidget } from "@/components/global/chatbot-widget";
import { ScrollToTop } from "@/components/global/scroll-to-top";
import { WhatsAppFloat } from "@/components/global/whatsapp-float";
import { siteConfig } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "VYRISE | Creative Marketing Media",
    template: "%s | VYRISE",
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--color-page)] text-[var(--color-ink)]">
        <HeaderShell />
        <div className="page-shell">
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <WhatsAppFloat />
        <ChatbotWidget />
        <ScrollToTop />
      </body>
    </html>
  );
}
