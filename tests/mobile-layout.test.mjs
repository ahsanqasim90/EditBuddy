import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("mobile landing keeps all four story panels and readable controls", async () => {
  const css = await read("app/marketing.css");
  assert.match(css, /\.car-story\{height:400svh/);
  assert.match(css, /\.story-panel\{min-height:100svh/);
  assert.match(css, /\.nav-cta\{min-height:44px/);
  assert.match(css, /\.plan-cta\{min-height:48px/);
  assert.match(css, /\.price-card li\{font-size:\.88rem/);
});

test("account and studio keep touch targets readable on phones", async () => {
  const account = await read("app/account/account.css");
  const studio = await read("app/studio/studio.css");
  const editor = await read("public/editor/style.css");
  assert.match(account, /\.auth-methods>a,\.account-primary\{min-height:48px/);
  assert.match(studio, /\.studio-back\{min-height:44px/);
  assert.match(editor, /html\.embedded-studio button,html\.embedded-studio select\{min-height:44px/);
  assert.match(editor, /height:min\(68svh,520px\)/);
});
