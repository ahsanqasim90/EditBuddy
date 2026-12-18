import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const account = await readFile(new URL('../app/account/page.tsx', import.meta.url), 'utf8');
const billing = await readFile(new URL('../app/api/billing/status/route.ts', import.meta.url), 'utf8');
const editor = await readFile(new URL('../public/editor/index.html', import.meta.url), 'utf8');
const planAccess = await readFile(new URL('../public/editor/plan-access.js', import.meta.url), 'utf8');
const app = await readFile(new URL('../public/editor/app.js', import.meta.url), 'utf8');
const billingService = await readFile(new URL('../lib/billing.ts', import.meta.url), 'utf8');
const studioPage = await readFile(new URL('../app/studio/page.tsx', import.meta.url), 'utf8');
const studioCss = await readFile(new URL('../app/studio/studio.css', import.meta.url), 'utf8');
const editorCss = await readFile(new URL('../public/editor/style.css', import.meta.url), 'utf8');
const portalDepth = await readFile(new URL('../public/editor/portal-depth.js', import.meta.url), 'utf8');
const editorHtml = await readFile(new URL('../public/editor/index.html', import.meta.url), 'utf8');

test('signup offers Google and email while clearly starting on Free', () => {
  assert.match(account, /Continue with Google/);
  assert.match(account, /Continue with email/);
  assert.match(account, /Free plan with 15 transcription credits/);
});

test('editor displays live plan credits and opens an upgrade gate when exhausted', () => {
  assert.match(editor, /id="planAccess"/);
  assert.match(editor, /\/editor\/plan-access\.js/);
  assert.match(billing, /upgradeRequired: subscription\.creditsRemaining <= 0/);
  assert.match(planAccess, /FREE LIMIT REACHED/);
  assert.match(planAccess, /Upgrade now/);
  assert.match(app, /credits_exhausted/);
  assert.match(app, /xenvora:upgrade-required/);
});

test('billing keeps a signed cookie fallback when Cloudflare D1 is unavailable on Vercel', () => {
  assert.match(billingService, /getDbOrNull/);
  assert.match(billingService, /createHmac\("sha256", secret\)/);
  assert.match(billingService, /httpOnly: true/);
  assert.match(billingService, /creditsRemaining: record\.creditsRemaining - amount/);
});

test('authenticated studio uses one composed header without duplicating the editor navigation', () => {
  assert.match(studioPage, /studio-context/);
  assert.match(studioPage, /studio-account/);
  assert.match(studioCss, /studio-context/);
  assert.match(portalDepth, /embedded-studio/);
  assert.match(editorCss, /html\.embedded-studio \.studio-header\{display:none\}/);
  assert.match(editorCss, /overflow-x:hidden/);
});

test('embedded Studio Noir exposes a focused three-step workflow without removing editor tools', () => {
  assert.match(editorHtml, /class="workflow-dock"/);
  assert.match(editorHtml, /data-stage-target="inputStage"/);
  assert.match(editorHtml, /data-stage-target="designStage"/);
  assert.match(editorHtml, /data-stage-target="exportStage"/);
  assert.match(editorCss, /Studio Noir/);
  assert.match(editorCss, /html\.embedded-studio \.intro,html\.embedded-studio \.ai-buddy-home\{display:none\}/);
  assert.match(portalDepth, /previewHeading\.append\(launcher\)/);
});

test('Studio Noir defaults to readable comfort text with a persistent compact toggle', () => {
  assert.match(editorHtml, /id="uiComfort"/);
  assert.match(portalDepth, /xenvora-ui-density/);
  assert.match(portalDepth, /comfortable-ui/);
  assert.match(editorCss, /comfortable-ui body\{font-size:16px\}/);
  assert.match(editorCss, /comfortable-ui \.template strong\{font-size:13px\}/);
});
