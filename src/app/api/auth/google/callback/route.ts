import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const storedState = request.cookies.get("gf_oauth_state")?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return NextResponse.redirect(new URL("/?authError=invalid_state", origin));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      new URL("/?authError=google_not_configured", origin),
    );
  }

  const redirectUri = `${origin}/api/auth/google/callback`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(new URL("/?authError=token_failed", origin));
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    return NextResponse.redirect(new URL("/?authError=token_missing", origin));
  }

  const userInfoRes = await fetch(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    },
  );

  if (!userInfoRes.ok) {
    return NextResponse.redirect(
      new URL("/?authError=userinfo_failed", origin),
    );
  }

  const profile = (await userInfoRes.json()) as {
    email?: string;
    name?: string;
    picture?: string;
  };

  if (!profile.email) {
    return NextResponse.redirect(new URL("/?authError=email_missing", origin));
  }

  const user = await prisma.user.upsert({
    where: { email: profile.email.toLowerCase() },
    update: {
      name: profile.name || profile.email.split("@")[0],
      image: profile.picture || null,
    },
    create: {
      email: profile.email.toLowerCase(),
      name: profile.name || profile.email.split("@")[0],
      image: profile.picture || null,
    },
  });

  await setSessionCookie(user.id);

  const response = NextResponse.redirect(new URL("/", origin));
  response.cookies.delete("gf_oauth_state");
  return response;
}
