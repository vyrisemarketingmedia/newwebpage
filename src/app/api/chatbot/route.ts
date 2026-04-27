import { NextResponse } from "next/server";

import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { parseChatbotLead } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          message:
            "Supabase is not configured yet. Add the required environment variables before using the chatbot lead flow.",
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();
    const payload = parseChatbotLead(formData);
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("chatbot_leads").insert(payload);

    if (error) {
      if (error.message.includes("Could not find the table")) {
        throw new Error(
          "Supabase tables are not created yet. Run the SQL from supabase/schema.sql in your Supabase SQL editor, then try again.",
        );
      }

      throw new Error(error.message);
    }

    return NextResponse.json({
      message: "Your requirement has been captured. The team can follow up from Supabase.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Unable to save this chatbot lead right now.",
      },
      { status: 400 },
    );
  }
}
