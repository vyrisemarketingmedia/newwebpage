import { NextResponse } from "next/server";

import {
  authCookieNames,
  getSupabaseAuthClient,
  isAuthorizedAdminEmail,
  isSupabaseAuthConfigured,
} from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    if (!isSupabaseAuthConfigured()) {
      return NextResponse.json(
        {
          message:
            "Supabase Auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY before using login.",
        },
        { status: 503 },
      );
    }

    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 },
      );
    }

    if (!isAuthorizedAdminEmail(email)) {
      return NextResponse.json(
        { message: "This email is not authorized for the Aureliya lead dashboard." },
        { status: 403 },
      );
    }

    const supabase = getSupabaseAuthClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session || !data.user) {
      return NextResponse.json(
        { message: error?.message ?? "Unable to sign in right now." },
        { status: 401 },
      );
    }

    if (!isAuthorizedAdminEmail(data.user.email ?? "")) {
      return NextResponse.json(
        { message: "This account is not allowed to access the Aureliya lead dashboard." },
        { status: 403 },
      );
    }

    const response = NextResponse.json({
      message: "Signed in successfully.",
    });

    const expiresAt = data.session.expires_at
      ? new Date(data.session.expires_at * 1000)
      : undefined;

    response.cookies.set(authCookieNames.accessToken, data.session.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: expiresAt,
    });

    response.cookies.set(authCookieNames.refreshToken, data.session.refresh_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Unable to sign in right now.",
      },
      { status: 500 },
    );
  }
}
