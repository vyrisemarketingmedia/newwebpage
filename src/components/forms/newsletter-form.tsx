"use client";

import { startTransition, useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  return (
    <form
      action={(formData) =>
        startTransition(async () => {
          setMessage("");
          const response = await fetch("/api/newsletter", {
            method: "POST",
            body: formData,
          });

          const result = (await response.json()) as { message: string };
          setStatus(response.ok ? "success" : "error");
          setMessage(result.message);
        })
      }
      className="rounded-[28px] border border-[var(--color-border)] bg-white p-3 shadow-[0_20px_50px_rgba(17,24,39,0.07)]"
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="input-field min-w-0 flex-1"
        />
        <button type="submit" className="primary-button whitespace-nowrap">
          Subscribe
        </button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      {message ? (
        <p
          className={`mt-3 text-sm ${
            status === "success" ? "text-emerald-700" : "text-rose-700"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
