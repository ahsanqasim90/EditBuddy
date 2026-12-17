import { NextRequest, NextResponse } from "next/server";
import {
  OAUTH_STATE_COOKIE,
  authCookie,
  authOrigin,
  createSessionToken,
  getGoogleAuthConfig,
  verifyOAuthState,
} from "@/app/chatgpt-auth";

export const dynamic = "force-dynamic";

type GoogleProfile = { sub?: string; email?: string; email_verified?: boolean; name?: string };

function authError(request: NextRequest, code: string) {
  const response = NextResponse.redirect(new URL(`/account?auth_error=${encodeURIComponent(code)}`, request.url));
  response.cookies.delete(OAUTH_STATE_COOKIE);
  return response;
}

export async function GET(request: NextRequest) {
  const config = getGoogleAuthConfig();
  if (!config) return authError(request, "google_not_configured");
  if (request.nextUrl.searchParams.get("error")) return authError(request, "google_cancelled");

  const code = request.nextUrl.searchParams.get("code");
  const stateToken = request.nextUrl.searchParams.get("state");
  const stateCookie = request.cookies.get(OAUTH_STATE_COOKIE)?.value;
  if (!code || !stateToken || !stateCookie || stateToken !== stateCookie) return authError(request, "invalid_state");
  const state = verifyOAuthState(stateToken);
  if (!state) return authError(request, "invalid_state");

  const origin = authOrigin(request.nextUrl.origin);
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: `${origin}/api/auth/google/callback`,
      grant_type: "authorization_code",
    }),
    cache: "no-store",
  });
  if (!tokenResponse.ok) return authError(request, "token_exchange_failed");
  const tokens = await tokenResponse.json() as { access_token?: string };
  if (!tokens.access_token) return authError(request, "token_exchange_failed");

  const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
    cache: "no-store",
  });
  if (!profileResponse.ok) return authError(request, "profile_failed");
  const profile = await profileResponse.json() as GoogleProfile;
  if (!profile.sub || !profile.email || profile.email_verified !== true) return authError(request, "unverified_email");

  const sessionToken = createSessionToken({
    userId: `google:${profile.sub}`,
    email: profile.email,
    fullName: profile.name || null,
  });
  if (!sessionToken) return authError(request, "session_failed");

  const response = NextResponse.redirect(new URL(state.returnTo, origin));
  response.cookies.set(authCookie.sessionName, sessionToken, {
    httpOnly: true,
    secure: origin.startsWith("https://"),
    sameSite: "lax",
    path: "/",
    maxAge: authCookie.sessionMaxAge,
  });
  response.cookies.delete(OAUTH_STATE_COOKIE);
  return response;
}
