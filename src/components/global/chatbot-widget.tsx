"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronDown, ChevronUp, ExternalLink, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { startTransition, useEffect, useRef, useState } from "react";

import { buildWhatsAppHref, quickQuestions, siteConfig } from "@/data/site";

type WidgetState = "closed" | "open";

export function ChatbotWidget() {
  const [widgetState, setWidgetState] = useState<WidgetState>("closed");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [draftRequirement, setDraftRequirement] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (widgetState !== "open") return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      setWidgetState("closed");
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setWidgetState("closed");
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [widgetState]);

  return (
    <>
      <AnimatePresence>
        {widgetState === "open" ? (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-[4.55rem] right-4 z-50 w-[calc(100vw-1.15rem)] max-w-[14.5rem] overflow-hidden rounded-[22px] border border-[rgba(121,132,169,0.16)] bg-[#f8fbff] text-[#1a2340] shadow-[0_24px_56px_rgba(15,23,42,0.22)] lg:bottom-[4.8rem] lg:right-5"
          >
            <div className="bg-[linear-gradient(135deg,#1b2c5a,#4a43f2)] px-3 py-3 text-white">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="inline-flex h-7.5 w-7.5 items-center justify-center rounded-[11px] bg-white/12">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-semibold">Aureliya Assistant</h3>
                    <p className="mt-1 text-[10px] leading-4 text-white/78">
                      Quick help for growth, content, websites, and campaigns.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWidgetState("closed")}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[10px] bg-white/12 transition hover:bg-white/20"
                  aria-label="Close chatbot"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2.5 px-3 py-3">
              <div className="rounded-[16px] border border-[rgba(121,132,169,0.12)] bg-white px-3 py-2.5 text-[11px] leading-5 text-[#55607b] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                Pick a quick prompt or leave your requirement below.
              </div>

              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.slice(0, 4).map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => setDraftRequirement(question)}
                    className="rounded-full border border-[rgba(121,132,169,0.14)] bg-[var(--color-soft)] px-2.5 py-1.5 text-[10px] font-medium leading-4 text-[var(--color-ink)] transition hover:border-[rgba(74,67,242,0.24)] hover:bg-white"
                  >
                    {question}
                  </button>
                ))}
              </div>

              <form
                action={(formData) =>
                  startTransition(async () => {
                    setMessage("");
                    const response = await fetch("/api/chatbot", {
                      method: "POST",
                      body: formData,
                    });
                    const result = (await response.json()) as { message: string };
                    setStatus(response.ok ? "success" : "error");
                    setMessage(result.message);
                    if (response.ok) {
                      setDraftRequirement("");
                    }
                  })
                }
                className="grid gap-1.5"
              >
                <input
                  name="name"
                  required
                  placeholder="Name"
                  className="input-field !rounded-[13px] !px-3 !py-2 !text-[12px]"
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email"
                  className="input-field !rounded-[13px] !px-3 !py-2 !text-[12px]"
                />
                <textarea
                  name="requirement"
                  required
                  rows={3}
                  value={draftRequirement}
                  onChange={(event) => setDraftRequirement(event.target.value)}
                  placeholder="Tell us what you need help with"
                  className="input-field min-h-[64px] resize-y !rounded-[14px] !px-3 !py-2 !text-[12px]"
                />

                <button
                  type="button"
                  onClick={() => setShowDetails((value) => !value)}
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]"
                >
                  {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  {showDetails ? "Hide extra details" : "Add company / phone"}
                </button>

                <AnimatePresence initial={false}>
                  {showDetails ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="grid gap-1.5 overflow-hidden"
                    >
                      <input
                        name="company"
                        placeholder="Company"
                        className="input-field !rounded-[13px] !px-3 !py-2 !text-[12px]"
                      />
                      <input
                        name="phone"
                        placeholder="Phone"
                        className="input-field !rounded-[13px] !px-3 !py-2 !text-[12px]"
                      />
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#1b2c5a,#4a43f2)] px-3 py-2.5 text-[12px] font-semibold text-white transition hover:opacity-92"
                  >
                    Submit
                  </button>
                  <Link
                    href={buildWhatsAppHref("Hello Aureliya, I would like to connect on WhatsApp.")}
                    target={siteConfig.whatsappNumber ? "_blank" : undefined}
                    rel={siteConfig.whatsappNumber ? "noreferrer" : undefined}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(121,132,169,0.14)] bg-white text-[var(--color-accent)] transition hover:border-[rgba(74,67,242,0.22)] hover:bg-[var(--color-soft)]"
                    aria-label="Open WhatsApp"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </form>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-[12px] border border-[rgba(121,132,169,0.14)] bg-white px-3 py-2 text-[11px] font-semibold text-[#2a334e] transition hover:bg-[var(--color-soft)]"
                >
                  Contact
                  <ExternalLink className="h-3 w-3" />
                </Link>
                <Link
                  href={buildWhatsAppHref("Hello Aureliya, I would like to connect on WhatsApp.")}
                  target={siteConfig.whatsappNumber ? "_blank" : undefined}
                  rel={siteConfig.whatsappNumber ? "noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[12px] border border-[rgba(121,132,169,0.14)] bg-white px-3 py-2 text-[11px] font-semibold text-[#2a334e] transition hover:bg-[var(--color-soft)]"
                >
                  WhatsApp
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>

              {message ? (
                <div
                  className={`rounded-[14px] px-3 py-2 text-[11px] leading-5 ${
                    status === "success"
                      ? "bg-emerald-500/10 text-emerald-700"
                      : "bg-rose-500/10 text-rose-700"
                  }`}
                >
                  {message}
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setWidgetState((value) => (value === "open" ? "closed" : "open"))}
        className="group fixed bottom-4 right-4 z-40 inline-flex h-10 items-center gap-2 rounded-[14px] border border-white/[0.12] bg-[linear-gradient(135deg,#20366d,#612f66)] px-2.5 text-sm font-semibold text-white shadow-[0_20px_42px_rgba(15,23,42,0.22)] transition duration-300 hover:-translate-y-1 lg:bottom-4 lg:right-5"
      >
        <span className="inline-flex h-6.5 w-6.5 items-center justify-center rounded-[10px] bg-white/[0.12]">
          <Bot className="h-3.5 w-3.5" />
        </span>
        <span className="hidden sm:inline">Ask AI</span>
        <Sparkles className="hidden h-3 w-3 text-white/[0.74] sm:inline" />
      </button>
    </>
  );
}
