import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the connected field-journal portfolio in the requested order", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Harsh Dobariya \| Software Engineer<\/title>/i);
  assert.match(html, /Where logic/);
  assert.match(html, /meets <em>imagination/);
  assert.match(html, /I build software systems, explore ideas/);
  assert.match(html, /Explore Harsh(?:'|&#x27;)s portfolio/);
  assert.match(html, /The Systems Lab/);
  assert.match(html, /Real-Time Collaborative Workspace/);
  assert.match(html, /Concurrent C\+\+ Key-Value Store/);
  assert.match(html, /Making invoice updates reliable during a billing migration/);
  assert.match(html, /Reported figures preserved from the existing portfolio/);
  assert.match(html, /15%/);
  assert.match(html, /2,000\+/);
  assert.match(html, /Community Dreams Foundation/);
  assert.match(html, /BrainyBeam Technologies/);
  assert.match(html, /Arizona State University/);
  assert.match(html, /Gujarat Technological University/);
  assert.match(html, /3\.5 \/ 4\.0/);
  assert.match(html, /8\.00 \/ 10/);
  assert.match(html, /Seattle, Washington/);
  assert.match(html, /href="\/poems"/);
  assert.match(html, /href="\/work\/concurrent-cpp-key-value-store"/);
  assert.match(html, /href="\/work\/real-time-collaborative-workspace"/);
  assert.match(html, /Harsh_Dobariya_Resume\.pdf/);
  assert.match(html, /harsh-dobariya-962238183/);
  assert.match(html, /HarshDobariya1801/);

  const hero = html.indexOf('class="field-hero section-shell"');
  const experience = html.indexOf('id="experience"');
  const projects = html.indexOf('id="work"');
  const education = html.indexOf('id="education"');
  const poetry = html.indexOf('id="poetry"');
  const about = html.indexOf('id="about"');
  assert.ok(hero > -1 && hero < experience && experience < projects && projects < education && education < poetry && poetry < about);

  const visibleText = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(visibleText, /\blorem ipsum\b|AgentTime|AI Resume Analyzer|multi-node capability|benchmark result/i);
});

test("server-renders direct project pages with transparent evidence boundaries", async () => {
  const kvResponse = await render("/work/concurrent-cpp-key-value-store");
  assert.equal(kvResponse.status, 200);
  const kv = await kvResponse.text();
  assert.match(kv, /Ask the project/);
  assert.match(kv, /What happens if the process crashes/);
  assert.match(kv, /What would Harsh change if he built this again/);
  assert.match(kv, /No model or private data is used/);
  assert.match(kv, /Multi-node future/);
  assert.match(kv, /data-demo-kind="kv"/);
  assert.match(kv, /not contain the C\+\+ project source or a benchmark harness/);
  assert.match(kv, /My note · Harsh/);
  assert.match(kv, /The hardest part was not the command syntax/);

  const collabResponse = await render("/work/real-time-collaborative-workspace");
  assert.equal(collabResponse.status, 200);
  const collab = await collabResponse.text();
  assert.match(collab, /WebSockets/);
  assert.match(collab, /Redis Pub\/Sub/);
  assert.match(collab, /PostgreSQL/);
  assert.match(collab, /Reconnect behavior is not represented/);
  assert.match(collab, /data-demo-kind="collaborative"/);
  assert.match(collab, /The difficult part was deciding which work needed to feel immediate/);
});

test("sitemap includes project and poetry routes", async () => {
  const sitemap = await readFile(new URL("app/sitemap.ts", projectRoot), "utf8");
  assert.match(sitemap, /\/work\/concurrent-cpp-key-value-store/);
  assert.match(sitemap, /\/work\/real-time-collaborative-workspace/);
  assert.match(sitemap, /\/poems/);
});

test("server-renders the poetry index and individual reading pages unchanged", async () => {
  const indexResponse = await render("/poems");
  assert.equal(indexResponse.status, 200);
  const indexHtml = await indexResponse.text();
  assert.match(indexHtml, /On love, distance, and looking within/);
  assert.match(indexHtml, /poems-cover-1600\.webp/);
  assert.match(indexHtml, /poems-cover-720\.webp/);
  assert.equal((indexHtml.match(/class="poem-list-title"/g) ?? []).length, 10);

  const hindiResponse = await render("/poems/tumko-dekhun-to");
  assert.equal(hindiResponse.status, 200);
  const hindiHtml = await hindiResponse.text();
  assert.match(hindiHtml, /lang="hi"/);
  assert.match(hindiHtml, /तुमको देखूँ तो फूल-सा बिखर जाता हूँ/);
  assert.match(hindiHtml, /—हर्ष/);
  assert.match(hindiHtml, /All poems/);

  const finalResponse = await render("/poems/prem-jahan-ant-hi-aarambh-hai");
  assert.equal(finalResponse.status, 200);
  const finalHtml = await finalResponse.text();
  assert.match(finalHtml, /<strong>जीवन ही प्रेम है।<\/strong>/);
  assert.match(finalHtml, /Back to all poems\./);
});

test("includes the required local assets and editable content sources", async () => {
  const resume = await stat(new URL("public/Harsh_Dobariya_Resume.pdf", projectRoot));
  const ogImage = await readFile(new URL("public/og.png", projectRoot));
  const poemCoverDesktop = await stat(new URL("public/poems/poems-cover-1600.webp", projectRoot));
  const poemCoverMobile = await stat(new URL("public/poems/poems-cover-720.webp", projectRoot));
  const readme = await readFile(new URL("README.md", projectRoot), "utf8");
  const notes = await readFile(new URL("app/work/project-notes.ts", projectRoot), "utf8");

  assert.ok(resume.size > 50_000);
  assert.equal(ogImage.readUInt32BE(16), 1200);
  assert.equal(ogImage.readUInt32BE(20), 630);
  assert.ok(poemCoverDesktop.size > poemCoverMobile.size);
  assert.match(readme, /concurrent-cpp-key-value-store/);
  assert.match(notes, /The hardest part was not the command syntax/);
});
