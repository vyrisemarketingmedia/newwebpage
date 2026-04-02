import { NextResponse } from "next/server";

import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { parseNewsletterLead } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          message:
            "Supabase is not configured yet. Add the required environment variables before capturing newsletter signups.",
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();
    const payload = parseNewsletterLead(formData);
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert(payload, { onConflict: "email" });

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({
      message: "You are subscribed. Future updates can be managed from Supabase.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Unable to save this subscription right now.",
      },
      { status: 400 },
    );
  }
}
