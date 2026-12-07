import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { previewServer } from "./preview.mjs";
import { catalog } from "./content.mjs";
import { shield } from "./rcs-shield.mjs";

let server;
let origin;
const text = (path) =>
  readFile(new URL(`./dist/${path}`, import.meta.url), "utf8");

before(async () => {
  server = previewServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => new Promise((resolve) => server.close(resolve)));

for (const [locale, prefix] of [
  ["en", ""],
  ["fr", "fr/"],
]) {
  for (const suffix of [
    "",
    "deadlines-reminder/",
    "deadlines-reminder/terms/",
    "deadlines-reminder/privacy/",
    "rcs-shield/",
    "rcs-shield/terms/",
    "rcs-shield/privacy/",
  ]) {
    test(`${locale} ${suffix || "index"}: anonymous page and local resources`, async () => {
      const path = `${prefix}${suffix}`;
      const response = await fetch(`${origin}/${path}`);
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      assert.match(html, /<h1\b/);
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.match(html, /noindex/);
      assert.match(
        html,
        /rel="canonical"[^>]+integrations\.raijucloudsystem\.com/,
      );
      assert.doesNotMatch(
        html,
        /<script\b|<iframe\b|<form\b|https?:\/\/[^"\s]+\.(?:js|css|woff2?)/i,
      );
      assert.doesNotMatch(
        html,
        /localStorage|sessionStorage|document\.cookie|evidence-engine\.raijucloudsystem/,
      );
      for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
        const linked = await fetch(new URL(link, origin));
        assert.equal(linked.status, 200, `broken local link ${link}`);
      }
      if (suffix === "deadlines-reminder/privacy/") {
        assert.match(html, /SQLite/);
        assert.match(html, /contact@raijucloudsystem\.com/);
        assert.match(
          html,
          locale === "fr" ? /purge automatique/ : /automatic purge/,
        );
      }
      if (suffix.startsWith("rcs-shield/")) {
        assert.match(html, /RCS Shield/);
        assert.match(html, /contact@raijucloudsystem\.com/);
        assert.doesNotMatch(html, /Deadlines Reminder \//, "no Deadlines Reminder heading on RCS Shield pages");
      }
      if (suffix === "rcs-shield/privacy/") {
        assert.doesNotMatch(html, /SQLite|GDPR|RGPD/, "no claim copied from Deadlines Reminder");
        assert.match(html, /Message Content/);
        assert.match(html, locale === "fr" ? /dix minutes/ : /ten minutes/);
        assert.match(html, locale === "fr" ? /Aucune durée de conservation fixe/ : /No fixed retention period/);
        assert.match(html, locale === "fr" ? /restent dans Discord/ : /remain in Discord/);
      }
      if (suffix === "rcs-shield/terms/") {
        assert.match(html, locale === "fr" ? /non actives/ : /not active/);
        assert.match(html, locale === "fr" ? /sont désactivées/ : /are disabled/);
      }
    });
  }
}

test("RCS Shield legal pages are dated separately", async () => {
  assert.equal(shield.updated, "2026-12-04");
  for (const prefix of ["", "fr/"]) {
    for (const kind of ["terms", "privacy"]) {
      assert.match(await text(`${prefix}rcs-shield/${kind}/index.html`), /datetime="2026-12-04"/);
    }
    assert.match(await text(`${prefix}deadlines-reminder/terms/index.html`), /datetime="2026-10-18"/);
  }
});

test("index lists both services", async () => {
  for (const prefix of ["", "fr/"]) {
    const html = await text(`${prefix}index.html`);
    assert.match(html, /href="(?:\/fr)?\/deadlines-reminder\/"/);
    assert.match(html, /href="(?:\/fr)?\/rcs-shield\/"/);
  }
});

test("known missing route returns a real 404; no SPA fallback", async () => {
  const response = await fetch(`${origin}/not-a-service`);
  assert.equal(response.status, 404);
  assert.match(await response.text(), /404/);
});
test("preview refuses write methods", async () => {
  assert.equal((await fetch(origin, { method: "POST" })).status, 405);
});
test("hosting is isolated and assets-only", async () => {
  const config = JSON.parse(
    (
      await readFile(new URL("./wrangler.jsonc", import.meta.url), "utf8")
    ).replace(/,\s*([}\]])/g, "$1"),
  );
  assert.equal(config.name, "rcs-integrations");
  assert.deepEqual(config.routes, [
    { pattern: "integrations.raijucloudsystem.com", custom_domain: true },
  ]);
  assert.equal(config.assets.not_found_handling, "404-page");
  assert.equal(config.workers_dev, false);
  for (const binding of [
    "main",
    "ai",
    "services",
    "d1_databases",
    "kv_namespaces",
    "durable_objects",
    "vars",
  ]) {
    assert.equal(config[binding], undefined, `unexpected binding ${binding}`);
  }
});
test("security headers and crawler policy", async () => {
  const headers = await text("_headers");
  assert.match(headers, /script-src 'none'/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /X-Robots-Tag: noindex, follow/i);
  assert.match(headers, /X-Content-Type-Options: nosniff/i);
  assert.match(await text("robots.txt"), /User-agent: \*/);
});
test("all documents are substantive and dated", () => {
  for (const source of [catalog, shield]) for (const locale of ["en", "fr"]) {
    for (const type of ["terms", "privacy"]) {
      const doc = source[locale][type];
      assert.ok(doc.sections.length >= 5);
      for (const section of doc.sections) {
        assert.ok(section.title.length > 3);
        assert.ok(
          section.paragraphs.every((paragraph) => paragraph.length > 30),
        );
      }
    }
  }
  assert.equal(catalog.updated, "2026-10-18");
});
