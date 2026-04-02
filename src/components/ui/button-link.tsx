import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "rounded-[18px] bg-[linear-gradient(135deg,#4a43f2,#2f57ff)] text-white shadow-[0_20px_60px_rgba(79,70,229,0.28)] hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(79,70,229,0.35)]",
  secondary:
    "rounded-[18px] border border-white/[0.15] bg-white/[0.08] text-white hover:-translate-y-0.5 hover:border-white/[0.3] hover:bg-white/[0.14]",
  ghost:
    "rounded-[18px] border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[color:rgba(74,67,242,0.35)] hover:bg-[var(--color-soft)]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold tracking-[0.02em] transition duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
