"use client";

import { startTransition, useState } from "react";

const initialState = {
  status: "idle" as "idle" | "success" | "error",
  message: "",
};

export function ContactForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [state, setState] = useState(initialState);

  async function handleSubmit(formData: FormData) {
    setState({ status: "idle", message: "" });

    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    const result = (await response.json()) as { message: string };

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong.");
    }

    return result.message;
  }

  return (
    <form
      action={(formData) =>
        startTransition(async () => {
          try {
            const message = await handleSubmit(formData);
            setState({ status: "success", message });
          } catch (error) {
            setState({
              status: "error",
              message:
                error instanceof Error ? error.message : "Unable to submit your inquiry.",
            });
          }
        })
      }
      className={`glass-card ${compact ? "p-5 sm:p-6" : "p-7 sm:p-8"}`}
    >
      <div className={`grid ${compact ? "gap-4 sm:grid-cols-2" : "gap-5 sm:grid-cols-2"}`}>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Full name
          <input
            name="fullName"
            required
            className="input-field"
            placeholder="Your full name"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Company name
          <input
            name="companyName"
            className="input-field"
            placeholder="Your company"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Email
          <input
            name="email"
            type="email"
            required
            className="input-field"
            placeholder="name@company.com"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Phone
          <input
            name="phone"
            className="input-field"
            placeholder="Phone or WhatsApp"
          />
        </label>
      </div>

      <div className={`grid ${compact ? "mt-4 gap-4" : "mt-5 gap-5"}`}>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Subject
          <input
            name="subject"
            className="input-field"
            placeholder="How can Aureliya help?"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
          Project brief
          <textarea
            name="message"
            required
            rows={compact ? 4 : 6}
            className={`input-field resize-y ${compact ? "min-h-[110px]" : "min-h-[140px]"}`}
            placeholder="Tell us about your goals, timeline, and the outcome you want."
          />
        </label>
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

      <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${compact ? "mt-5" : "mt-6"}`}>
        <p className={`${compact ? "max-w-[28rem] text-[0.92rem] leading-6" : "text-sm"} text-[var(--color-muted)]`}>
          Replies, success states, and Supabase storage are handled through secure server routes.
        </p>
        <button type="submit" className={`primary-button whitespace-nowrap ${compact ? "px-5 py-3 text-sm" : ""}`}>
          Send inquiry
        </button>
      </div>

      {state.message ? (
        <div
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${
            state.status === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {state.message}
        </div>
      ) : null}
    </form>
  );
}
