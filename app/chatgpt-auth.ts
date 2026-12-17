import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export type ChatGPTUser = {
  userId: string;
  displayName: string;
  email: string;
  fullName: string | null;
};

const USER_ID_HEADER = "oai-authenticated-user-id";
const USER_EMAIL_HEADER = "oai-authenticated-user-email";
const USER_FULL_NAME_HEADER = "oai-authenticated-user-full-name";
const USER_FULL_NAME_ENCODING_HEADER =
  "oai-authenticated-user-full-name-encoding";
const PERCENT_ENCODED_UTF8 = "percent-encoded-utf-8";
const SESSION_COOKIE = "xenvora_session";
export const OAUTH_STATE_COOKIE = "xenvora_oauth_state";
const SIGN_IN_PATH = "/api/auth/google";
const SIGN_OUT_PATH = "/api/auth/signout";
const CALLBACK_PATH = "/api/auth/google/callback";

type SignedPayload = { exp: number };
type SessionPayload = SignedPayload & { userId: string; email: string; fullName: string | null };
export type OAuthStatePayload = SignedPayload & { nonce: string; returnTo: string };

export async function getChatGPTUser(): Promise<ChatGPTUser | null> {
  const requestHeaders = await headers();
  const userId = requestHeaders.get(USER_ID_HEADER);
  const email = requestHeaders.get(USER_EMAIL_HEADER);
  if (userId && email) {
    const encodedFullName = requestHeaders.get(USER_FULL_NAME_HEADER);
    const fullName =
      encodedFullName &&
      requestHeaders.get(USER_FULL_NAME_ENCODING_HEADER) === PERCENT_ENCODED_UTF8
        ? safeDecodeURIComponent(encodedFullName)
        : null;
    return { userId, displayName: fullName ?? email, email, fullName };
  }

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = token ? verifySignedToken<SessionPayload>(token, "session") : null;
  if (!session?.userId || !session.email) return null;
  return {
    userId: session.userId,
    displayName: session.fullName ?? session.email,
    email: session.email,
    fullName: session.fullName,
  };
}

export async function requireChatGPTUser(
  returnTo: string,
): Promise<ChatGPTUser> {
  const user = await getChatGPTUser();
  if (user) return user;

  redirect(chatGPTSignInPath(returnTo));
}

export function chatGPTSignInPath(returnTo: string): string {
  const safeReturnTo = safeRelativeReturnPath(returnTo);
  return `${SIGN_IN_PATH}?return_to=${encodeURIComponent(safeReturnTo)}`;
}

export function chatGPTSignOutPath(returnTo = "/"): string {
  const safeReturnTo = safeRelativeReturnPath(returnTo);
  return `${SIGN_OUT_PATH}?return_to=${encodeURIComponent(safeReturnTo)}`;
}

function safeRelativeReturnPath(value: string): string {
  if (!value.startsWith("/") || value.startsWith("//")) return "/";

  let url: URL;
  try {
    url = new URL(value, "https://app.local");
  } catch {
    return "/";
  }
  if (url.origin !== "https://app.local") return "/";
  if (isReservedAuthPath(url.pathname)) return "/";

  return `${url.pathname}${url.search}${url.hash}`;
}

export function safeAuthReturnPath(value: string | null | undefined): string {
  return safeRelativeReturnPath(value || "/");
}

export function getGoogleAuthConfig() {
  const clientId = process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET;
  const authSecret = process.env.AUTH_SECRET || clientSecret;
  if (!clientId || !clientSecret || !authSecret) return null;
  return { clientId, clientSecret, authSecret };
}

export function authOrigin(fallbackOrigin: string): string {
  const configured = process.env.AUTH_URL;
  if (!configured) return fallbackOrigin;
  try { return new URL(configured).origin; } catch { return fallbackOrigin; }
}

export function createOAuthState(returnTo: string, nonce: string): string | null {
  return createSignedToken<OAuthStatePayload>({
    nonce,
    returnTo: safeRelativeReturnPath(returnTo),
    exp: Date.now() + 10 * 60 * 1000,
  }, "oauth-state");
}

export function verifyOAuthState(token: string): OAuthStatePayload | null {
  return verifySignedToken<OAuthStatePayload>(token, "oauth-state");
}

export function createSessionToken(user: { userId: string; email: string; fullName: string | null }): string | null {
  return createSignedToken<SessionPayload>({ ...user, exp: Date.now() + 30 * 24 * 60 * 60 * 1000 }, "session");
}

export const authCookie = { sessionName: SESSION_COOKIE, sessionMaxAge: 30 * 24 * 60 * 60 };

function createSignedToken<T extends SignedPayload>(payload: T, purpose: string): string | null {
  const secret = getGoogleAuthConfig()?.authSecret;
  if (!secret) return null;
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(`${purpose}.${encoded}`).digest("base64url");
  return `${encoded}.${signature}`;
}

function verifySignedToken<T extends SignedPayload>(token: string, purpose: string): T | null {
  const secret = getGoogleAuthConfig()?.authSecret;
  if (!secret) return null;
  const [encoded, signature, extra] = token.split(".");
  if (!encoded || !signature || extra) return null;
  const expected = createHmac("sha256", secret).update(`${purpose}.${encoded}`).digest("base64url");
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length || !timingSafeEqual(receivedBuffer, expectedBuffer)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
    return typeof payload.exp === "number" && payload.exp > Date.now() ? payload : null;
  } catch { return null; }
}

function isReservedAuthPath(pathname: string): boolean {
  return (
    pathname === SIGN_IN_PATH ||
    pathname === SIGN_OUT_PATH ||
    pathname === CALLBACK_PATH
  );
}

function safeDecodeURIComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}
