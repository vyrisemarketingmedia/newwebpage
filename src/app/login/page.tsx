"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  return (
    <section className="section-padding px-3 sm:px-5">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hero-panel p-10 text-white sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/[0.68]">
            Internal access
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Lead tracking access for the Aureliya team.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/[0.74]">
            This premium login screen now connects to real Supabase email-and-password sign-in, giving the Aureliya team a cleaner and safer entry point into enquiry tracking.
          </p>
          <div className="mt-10 rounded-[28px] border border-white/[0.1] bg-white/[0.06] p-5">
            <p className="text-sm leading-7 text-white/[0.74]">
              Use the Aureliya admin email that has been enabled in Supabase Auth. Once signed in, the leads dashboard shows contact, chatbot, and newsletter enquiries.
            </p>
          </div>
          <div className="mt-6 overflow-hidden rounded-[28px] border border-white/[0.1] bg-white/[0.05]">
            <div className="relative h-[220px]">
              <Image
                src="/content/login-internal-access.png"
                alt="Aureliya internal access visual"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,58,0.05),rgba(7,22,58,0.42))]" />
            </div>
          </div>
        </div>

        <div className="glass-card p-8 sm:p-10">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-muted)]">
            Aureliya team sign-in
          </div>
          <div className="mt-8 flex justify-center">
            <Image
              src="/content/Aureliya Logo with bg.jpeg"
              alt="Aureliya logo"
              width={112}
              height={112}
              className="h-24 w-24 rounded-[22px] object-cover"
            />
          </div>
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              setIsSubmitting(true);
              setMessage(null);

              try {
                const response = await fetch("/api/auth/login", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ email, password }),
                });

                const data = (await response.json()) as { message?: string };

                if (!response.ok) {
                  setMessage(data.message ?? "Unable to sign in right now.");
                  return;
                }

                startTransition(() => router.push("/leads"));
              } catch {
                setMessage("Unable to sign in right now.");
              } finally {
                setIsSubmitting(false);
              }
            }}
            className="mt-8 grid gap-4"
          >
            <input
              className="input-field"
              type="email"
              required
              placeholder="Work email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              className="input-field"
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button type="submit" className="primary-button w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Access lead tracker"}
            </button>
          </form>
          {message ? (
            <p className="mt-4 rounded-2xl border border-[rgba(184,63,63,0.12)] bg-[rgba(184,63,63,0.04)] px-4 py-3 text-sm leading-7 text-[#7c2d2d]">
              {message}
            </p>
          ) : null}
          <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
            Only approved Aureliya admin accounts can sign in to the internal enquiry dashboard.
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
