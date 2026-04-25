import Image from "next/image";
import { redirect } from "next/navigation";

import {
  getAuthenticatedAdminUser,
  getSupabaseAdmin,
  isSupabaseConfigured,
} from "@/lib/supabase";
import { Container } from "@/components/ui/container";

async function getLeadData() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = getSupabaseAdmin();

  const [contact, chatbot, newsletter] = await Promise.all([
    supabase.from("contact_leads").select("*").order("created_at", { ascending: false }).limit(8),
    supabase.from("chatbot_leads").select("*").order("created_at", { ascending: false }).limit(8),
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  return {
    contact: contact.data ?? [],
    chatbot: chatbot.data ?? [],
    newsletter: newsletter.data ?? [],
  };
}

export default async function LeadsPage() {
  const adminUser = await getAuthenticatedAdminUser();

  if (!adminUser) {
    redirect("/login");
  }

  const data = await getLeadData();

  return (
    <section className="section-padding px-3 sm:px-5">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="glass-card p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Lead tracker
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
              Internal lead visibility for the Aureliya team.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-muted)]">
              This internal page is designed for lead review after website launch. If Supabase is connected, it shows recent contact, chatbot, and newsletter entries.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-muted)]">
                Signed in as {adminUser.email}
              </div>
              <form action="/api/auth/logout" method="post">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-ink)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-[rgba(121,132,169,0.15)] bg-white shadow-[0_22px_70px_rgba(15,23,42,0.07)]">
            <div className="relative h-[280px]">
              <Image
                src="/content/leads-dashboard-visual.png"
                alt="Aureliya leads dashboard visual"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,58,0.05),rgba(7,22,58,0.42))]" />
            </div>
          </div>
        </div>

        {!data ? (
          <div className="mt-8 glass-card p-8 text-[var(--color-muted)]">
            Supabase is not configured yet. Add the production environment variables to populate this dashboard with live leads.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">Contact leads</h2>
              <div className="mt-5 grid gap-4">
                {data.contact.length ? (
                  data.contact.map((lead: { id: string; full_name: string; email: string; subject: string | null }) => (
                    <div key={lead.id} className="rounded-2xl bg-[var(--color-surface)] p-4">
                      <p className="font-semibold text-[var(--color-ink)]">{lead.full_name}</p>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">{lead.email}</p>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">{lead.subject || "General inquiry"}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[var(--color-muted)]">No contact leads yet.</p>
                )}
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">Chatbot leads</h2>
              <div className="mt-5 grid gap-4">
                {data.chatbot.length ? (
                  data.chatbot.map((lead: { id: string; name: string; email: string; requirement: string }) => (
                    <div key={lead.id} className="rounded-2xl bg-[var(--color-surface)] p-4">
                      <p className="font-semibold text-[var(--color-ink)]">{lead.name}</p>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">{lead.email}</p>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">{lead.requirement}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[var(--color-muted)]">No chatbot leads yet.</p>
                )}
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">Newsletter</h2>
              <div className="mt-5 grid gap-4">
                {data.newsletter.length ? (
                  data.newsletter.map((lead: { id: string; email: string }) => (
                    <div key={lead.id} className="rounded-2xl bg-[var(--color-surface)] p-4">
                      <p className="font-semibold text-[var(--color-ink)]">{lead.email}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[var(--color-muted)]">No newsletter subscribers yet.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
