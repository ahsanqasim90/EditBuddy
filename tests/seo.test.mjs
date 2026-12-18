import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("homepage has complete search and social metadata", async () => {
  const page = await read("app/page.tsx");
  assert.match(page, /AI Video Caption Generator & Editor/);
  assert.match(page, /alternates:\s*\{ canonical: "\/" \}/);
  assert.match(page, /openGraph:/);
  assert.match(page, /twitter:/);
  assert.match(page, /SoftwareApplication/);
  assert.match(page, /application\/ld\+json/);
});

test("crawler discovery files expose only the public landing page", async () => {
  const robots = await read("app/robots.ts");
  const sitemap = await read("app/sitemap.ts");
  assert.match(robots, /sitemap\.xml/);
  assert.match(robots, /\/api\//);
  assert.match(sitemap, /url: siteUrl/);
  assert.doesNotMatch(sitemap, /\/account|\/studio|\/editor/);
});

test("private application surfaces are noindex", async () => {
  for (const path of ["app/account/page.tsx", "app/studio/page.tsx"]) {
    const source = await read(path);
    assert.match(source, /robots:\s*\{ index: false, follow: false/);
  }
  const editor = await read("public/editor/index.html");
  assert.match(editor, /name="robots" content="noindex,nofollow,noarchive"/);
});
