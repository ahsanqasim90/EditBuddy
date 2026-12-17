import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  OAUTH_STATE_COOKIE,
  authOrigin,
  createOAuthState,
  getGoogleAuthConfig,
  safeAuthReturnPath,
} from "@/app/chatgpt-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const config = getGoogleAuthConfig();
  if (!config) return NextResponse.redirect(new URL("/account?auth_error=google_not_configured", request.url));

  const returnTo = safeAuthReturnPath(request.nextUrl.searchParams.get("return_to"));
  const state = createOAuthState(returnTo, randomUUID());
  if (!state) return NextResponse.redirect(new URL("/account?auth_error=google_not_configured", request.url));

  const origin = authOrigin(request.nextUrl.origin);
  const callbackUrl = `${origin}/api/auth/google/callback`;
  const googleUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  googleUrl.searchParams.set("client_id", config.clientId);
  googleUrl.searchParams.set("redirect_uri", callbackUrl);
  googleUrl.searchParams.set("response_type", "code");
  googleUrl.searchParams.set("scope", "openid email profile");
  googleUrl.searchParams.set("state", state);
  googleUrl.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(googleUrl);
  response.cookies.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: origin.startsWith("https://"),
    sameSite: "lax",
    path: "/",
    maxAge: 10 * 60,
  });
  return response;
}
