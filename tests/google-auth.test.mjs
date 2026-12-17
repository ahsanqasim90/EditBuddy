import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Google sign-in uses a real OAuth route instead of the ChatGPT-only endpoint", async () => {
  const account = await read("app/account/page.tsx");
  const auth = await read("app/chatgpt-auth.ts");
  assert.match(auth, /const SIGN_IN_PATH = "\/api\/auth\/google"/);
  assert.doesNotMatch(account, /method=google/);
});

test("Google OAuth validates state and creates a secure session cookie", async () => {
  const start = await read("app/api/auth/google/route.ts");
  const callback = await read("app/api/auth/google/callback/route.ts");
  assert.match(start, /response_type", "code"/);
  assert.match(start, /httpOnly: true/);
  assert.match(callback, /stateToken !== stateCookie/);
  assert.match(callback, /email_verified !== true/);
  assert.match(callback, /createSessionToken/);
  assert.match(callback, /sameSite: "lax"/);
});

test("the old hosted sign-in URL forwards to the standalone Google flow", async () => {
  const legacyRoute = await read("app/signin-with-chatgpt/route.ts");
  assert.match(legacyRoute, /chatGPTSignInPath/);
  assert.match(legacyRoute, /NextResponse\.redirect/);
});
