/**
 * Smoke test: starts the production build and checks every URL in the sitemap.
 * Each page must return 200, have one <h1>, valid structured data, a unique title,
 * a useful description, headings in order, and alt text. Links, images, and icons must resolve.
 * Security headers (including the Content Security Policy) and llms.txt must be present.
 *
 *   npm run build && npm run test:smoke
 *
 * Uses only Node's built in test runner, so there is nothing extra to install.
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const PORT = 3999;
const BASE = `http://127.0.0.1:${PORT}`;
let server;

async function waitForServer(ms = 30000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Server did not start. Did you run npm run build first?");
}

before(async () => {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    stdio: "ignore",
    env: { ...process.env, NODE_ENV: "production" },
  });
  await waitForServer();
});

after(() => server?.kill());

test("robots.txt and sitemap.xml respond", async () => {
  assert.equal((await fetch(`${BASE}/robots.txt`)).status, 200);
  const sitemap = await fetch(`${BASE}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
});

test("every sitemap page renders with one h1 and structured data", async () => {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(paths.length > 5, "sitemap lists pages");
  const seenTitles = new Map();
  for (const path of paths) {
    const res = await fetch(`${BASE}${path}`);
    assert.equal(res.status, 200, `${path} returns 200`);
    const html = await res.text();
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${path} has exactly one h1`);
    assert.ok(html.includes("application/ld+json"), `${path} has structured data`);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, `${path} has a title`);
    const parts = title.split(" | ");
    assert.equal(new Set(parts).size, parts.length, `${path} title does not repeat itself: "${title}"`);

    // Every page needs its own title, or search engines treat them as duplicates.
    assert.ok(!seenTitles.has(title), `${path} and ${seenTitles.get(title)} share the title "${title}"`);
    seenTitles.set(title, path);

    // Meta description long enough to be useful, short enough not to be cut off.
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    assert.ok(desc.length >= 50 && desc.length <= 170, `${path} description is ${desc.length} characters`);

    // Structured data must parse.
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => JSON.parse(m[1]), `${path} has valid JSON LD`);
    }

    // Headings never skip a level (h1 straight to h3), which screen readers and Lighthouse flag.
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    for (let i = 1; i < levels.length; i++) {
      assert.ok(levels[i] <= levels[i - 1] + 1, `${path} heading order skips from h${levels[i - 1]} to h${levels[i]}`);
    }

    // Every image has alt text.
    for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
      assert.ok(/\salt="/.test(img), `${path} image without alt: ${img.slice(0, 80)}`);
    }

    // No leftover template text.
    assert.ok(!/Lorem|TODO|FIXME|\{\{|\bundefined\b|\[object Object\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, "")), `${path} has leftover template text`);
  }
});

test("internal links and images resolve", async () => {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const targets = new Set();
  for (const path of paths) {
    const html = await (await fetch(`${BASE}${path}`)).text();
    for (const m of html.matchAll(/<a[^>]+href="(\/[^"#]*)/g)) targets.add(m[1] || "/");
    for (const m of html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) targets.add(m[1].replaceAll("&amp;", "&"));
  }
  for (const t of targets) {
    assert.equal((await fetch(`${BASE}${t}`)).status, 200, `${t} resolves`);
  }
});

test("icons, favicon, manifest, and social image respond", async () => {
  for (const path of ["/icon", "/apple-icon", "/favicon.ico", "/opengraph-image"]) {
    const res = await fetch(`${BASE}${path}`);
    assert.equal(res.status, 200, `${path} returns 200`);
    assert.match(res.headers.get("content-type") ?? "", /^image\//, `${path} is an image`);
  }
  const manifest = await fetch(`${BASE}/manifest.webmanifest`);
  assert.equal(manifest.status, 200);
  assert.ok((await manifest.json()).name, "manifest has a name");
});

test("unknown pages return 404", async () => {
  assert.equal((await fetch(`${BASE}/this-page-does-not-exist`)).status, 404);
});

test("security headers are set", async () => {
  const res = await fetch(BASE);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.ok(res.headers.get("referrer-policy"));
  assert.equal(res.headers.get("x-frame-options"), "SAMEORIGIN");
  assert.ok(res.headers.get("strict-transport-security"), "HSTS header is set");
  assert.equal(res.headers.get("x-powered-by"), null, "x-powered-by is hidden");
  const csp = res.headers.get("content-security-policy") ?? "";
  assert.match(csp, /default-src 'self'/, "Content Security Policy is set");
  assert.match(csp, /frame-ancestors 'self'/, "CSP blocks other sites from framing this one");
});

test("llms.txt describes the business for AI search", async () => {
  const res = await fetch(`${BASE}/llms.txt`);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.match(text, /^# .+/m, "llms.txt starts with the business name");
  assert.match(text, /## Services/, "llms.txt lists services");
});

test("business schema follows Google's review rules", async () => {
  const html = await (await fetch(BASE)).text();
  assert.doesNotMatch(html, /"aggregateRating"/, "no self serving review stars in schema");
  assert.match(html, /"logo":/, "business schema has a logo");
});
