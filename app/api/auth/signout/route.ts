import { NextRequest, NextResponse } from "next/server";
import { authCookie, safeAuthReturnPath } from "@/app/chatgpt-auth";
import { billingCookieName } from "@/lib/billing";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const returnTo = safeAuthReturnPath(request.nextUrl.searchParams.get("return_to"));
  const response = NextResponse.redirect(new URL(returnTo, request.nextUrl.origin));
  response.cookies.delete(authCookie.sessionName);
  response.cookies.delete(billingCookieName);
  return response;
}
