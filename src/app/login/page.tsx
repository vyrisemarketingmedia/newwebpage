"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

import { ButtonLink } from "@/components/ui/button-link";

export default function LoginPage() {
  const router = useRouter();

  return (
    <section className="section-padding px-3 sm:px-5">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hero-panel p-10 text-white sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/[0.68]">
            Internal access
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Lead tracking access for the VYRISE team.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/[0.74]">
            This premium login screen gives the team a cleaner entry point into website lead tracking. It is designed for future authentication expansion while already supporting the internal dashboard flow.
          </p>
          <div className="mt-10 rounded-[28px] border border-white/[0.1] bg-white/[0.06] p-5">
            <p className="text-sm leading-7 text-white/[0.74]">
              The next phase can secure this with Supabase Auth, role-based access, and protected lead history routes.
            </p>
          </div>
        </div>

        <div className="glass-card p-8 sm:p-10">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-muted)]">
            VYRISE team sign-in
          </div>
          <div className="mt-8 flex justify-center">
            <Image
              src="/brand/logo-wordmark-black.png"
              alt="VYRISE logo"
              width={208}
              height={40}
              className="h-auto w-52"
            />
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              startTransition(() => router.push("/leads"));
            }}
            className="mt-8 grid gap-4"
          >
            <input className="input-field" type="email" required placeholder="Work email" />
            <input className="input-field" type="password" required placeholder="Password" />
            <button type="submit" className="primary-button w-full">
              Access lead tracker
            </button>
          </form>
          <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
            This screen currently routes into the internal lead dashboard and is intentionally structured so authentication can be connected later.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="ghost" className="w-full">
              Back to website
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
