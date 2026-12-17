import { NextRequest, NextResponse } from "next/server";
import { chatGPTSignInPath, safeAuthReturnPath } from "@/app/chatgpt-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const returnTo = safeAuthReturnPath(request.nextUrl.searchParams.get("return_to"));
  return NextResponse.redirect(new URL(chatGPTSignInPath(returnTo), request.nextUrl.origin));
}
