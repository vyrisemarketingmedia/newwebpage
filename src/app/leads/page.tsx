import Image from "next/image";
import { redirect } from "next/navigation";

import {
  getAuthenticatedAdminUser,
  getSupabaseAdmin,
  isSupabaseConfigured,
} from "@/lib/supabase";
import { Container } from "@/components/ui/container";
import { LogoutButton } from "@/components/leads/logout-button";

type ContactLead = {
  id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
};

type ChatbotLead = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  requirement: string;
  created_at: string;
};

type NewsletterLead = {
  id: string;
  email: string;
  created_at: string;
};

function formatLeadDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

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
              <LogoutButton />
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
          <div className="mt-8 grid gap-6">
            <div className="glass-card overflow-hidden p-0">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] px-6 py-5">
                <div>
                  <h2 className="text-xl font-semibold text-[var(--color-ink)]">Contact leads</h2>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    Full enquiries submitted from the contact page.
                  </p>
                </div>
                <div className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-sm font-medium text-[var(--color-muted)]">
                  {data.contact.length} entries
                </div>
              </div>
              {data.contact.length ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full border-separate border-spacing-0 text-left">
                    <thead className="bg-[var(--color-surface)]">
                      <tr className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                        <th className="px-5 py-4 font-semibold">Date</th>
                        <th className="px-5 py-4 font-semibold">Name</th>
                        <th className="px-5 py-4 font-semibold">Company</th>
                        <th className="px-5 py-4 font-semibold">Email</th>
                        <th className="px-5 py-4 font-semibold">Phone</th>
                        <th className="px-5 py-4 font-semibold">Subject</th>
                        <th className="px-5 py-4 font-semibold">Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.contact.map((lead: ContactLead) => (
                        <tr key={lead.id} className="align-top text-sm text-[var(--color-ink)] odd:bg-white even:bg-[rgba(247,244,238,0.55)]">
                          <td className="px-5 py-4 text-[var(--color-muted)]">{formatLeadDate(lead.created_at)}</td>
                          <td className="px-5 py-4 font-medium">{lead.full_name}</td>
                          <td className="px-5 py-4 text-[var(--color-muted)]">{lead.company_name || "-"}</td>
                          <td className="px-5 py-4 text-[var(--color-muted)]">{lead.email}</td>
                          <td className="px-5 py-4 text-[var(--color-muted)]">{lead.phone || "-"}</td>
                          <td className="px-5 py-4 text-[var(--color-muted)]">{lead.subject || "General inquiry"}</td>
                          <td className="max-w-[26rem] px-5 py-4 leading-7 text-[var(--color-muted)]">{lead.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="px-6 py-5 text-sm text-[var(--color-muted)]">No contact leads yet.</p>
              )}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
              <div className="glass-card overflow-hidden p-0">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] px-6 py-5">
                  <div>
                    <h2 className="text-xl font-semibold text-[var(--color-ink)]">Chatbot leads</h2>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      Quick conversations captured through the site assistant.
                    </p>
                  </div>
                  <div className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-sm font-medium text-[var(--color-muted)]">
                    {data.chatbot.length} entries
                  </div>
                </div>
                {data.chatbot.length ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-separate border-spacing-0 text-left">
                      <thead className="bg-[var(--color-surface)]">
                        <tr className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                          <th className="px-5 py-4 font-semibold">Date</th>
                          <th className="px-5 py-4 font-semibold">Name</th>
                          <th className="px-5 py-4 font-semibold">Company</th>
                          <th className="px-5 py-4 font-semibold">Email</th>
                          <th className="px-5 py-4 font-semibold">Phone</th>
                          <th className="px-5 py-4 font-semibold">Requirement</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.chatbot.map((lead: ChatbotLead) => (
                          <tr key={lead.id} className="align-top text-sm text-[var(--color-ink)] odd:bg-white even:bg-[rgba(247,244,238,0.55)]">
                            <td className="px-5 py-4 text-[var(--color-muted)]">{formatLeadDate(lead.created_at)}</td>
                            <td className="px-5 py-4 font-medium">{lead.name}</td>
                            <td className="px-5 py-4 text-[var(--color-muted)]">{lead.company || "-"}</td>
                            <td className="px-5 py-4 text-[var(--color-muted)]">{lead.email}</td>
                            <td className="px-5 py-4 text-[var(--color-muted)]">{lead.phone || "-"}</td>
                            <td className="max-w-[22rem] px-5 py-4 leading-7 text-[var(--color-muted)]">{lead.requirement}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="px-6 py-5 text-sm text-[var(--color-muted)]">No chatbot leads yet.</p>
                )}
              </div>

              <div className="glass-card overflow-hidden p-0">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] px-6 py-5">
                  <div>
                    <h2 className="text-xl font-semibold text-[var(--color-ink)]">Newsletter</h2>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      Subscribers collected from footer and CTA forms.
                    </p>
                  </div>
                  <div className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-sm font-medium text-[var(--color-muted)]">
                    {data.newsletter.length} entries
                  </div>
                </div>
                {data.newsletter.length ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-separate border-spacing-0 text-left">
                      <thead className="bg-[var(--color-surface)]">
                        <tr className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                          <th className="px-5 py-4 font-semibold">Date</th>
                          <th className="px-5 py-4 font-semibold">Email</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.newsletter.map((lead: NewsletterLead) => (
                          <tr key={lead.id} className="align-top text-sm text-[var(--color-ink)] odd:bg-white even:bg-[rgba(247,244,238,0.55)]">
                            <td className="px-5 py-4 text-[var(--color-muted)]">{formatLeadDate(lead.created_at)}</td>
                            <td className="px-5 py-4 font-medium">{lead.email}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="px-6 py-5 text-sm text-[var(--color-muted)]">No newsletter subscribers yet.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
