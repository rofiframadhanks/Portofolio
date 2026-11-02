import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const source = await readFile(
  path.join(projectRoot, "portfolio_knowledge_base_rofif.md"),
  "utf8",
);
const privateFacts = [
  ...source.matchAll(
    /^- \*\*(?:Phone|Residential address) \(from CV\):\*\* (.+)$/gm,
  ),
].map((match) => match[1].trim());
assert.equal(
  privateFacts.length,
  2,
  "Privacy assertions must read both private facts from the source",
);
const assertPublic = (text) => {
  for (const fact of privateFacts)
    assert.ok(
      !text.includes(fact),
      "Private source data appeared in public output",
    );
};
const root = await fetch(base, { redirect: "manual" });
assert.equal(root.status, 302);
assert.equal(root.headers.get("location"), "/id");
for (const locale of ["id", "en"]) {
  const response = await fetch(`${base}/${locale}`);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.ok(html.includes(`<html lang="${locale}"`));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const id of [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "education",
    "contact",
  ])
    assert.ok(html.includes(`id="${id}"`), `Missing section ${id}`);
  for (const fact of [
    "SIDORA",
    "Selenium WebDriver",
    "453",
    "Oracle Academy",
    "2024",
    "2026",
  ])
    assert.ok(html.includes(fact));
  assert.ok(!html.includes("New React Router App"));
  assertPublic(html);
  assert.ok(
    html.includes('href="https://github.com/Aldoptma0704/SIDORA"'),
    "SIDORA repository link must match the owner-provided URL",
  );
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0];
  if (process.env.EXPECT_SITE_URL) {
    assert.ok(canonical?.includes(`${process.env.EXPECT_SITE_URL}/${locale}`));
    assert.ok(html.includes(`${process.env.EXPECT_SITE_URL}/og-image.png`));
    assert.ok(html.includes('hrefLang="id"') || html.includes('hreflang="id"'));
  } else
    assert.equal(
      canonical,
      undefined,
      "Unconfigured site must not invent a canonical domain",
    );
  console.log(`PASS /${locale}: SSR, locale, content, metadata, privacy`);
}
for (const url of ["/fr", "/id/missing", "/unknown/path"]) {
  const response = await fetch(base + url);
  const html = await response.text();
  assert.equal(response.status, 404);
  assert.ok(html.includes("noindex"));
  assert.ok(html.includes('href="/id"'));
  console.log(`PASS ${url}: 404 and recovery`);
}
for (const asset of ["/workspace.svg", "/favicon.svg", "/og-image.png"]) {
  const response = await fetch(base + asset);
  assert.equal(response.status, 200, asset);
  if (asset.endsWith(".png")) {
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.deepEqual([...bytes.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  }
}
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await inspect(filename);
    else if (/\.(?:js|json|html|css|svg)$/.test(filename))
      assertPublic(await readFile(filename, "utf8"));
  }
}
await inspect(path.join(projectRoot, "build/client"));
console.log(
  "PASS public assets and privacy scan of all client build text assets",
);
