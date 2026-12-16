import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

type RuntimeSignals = { consoleErrors: string[]; failedRequests: string[]; failedResponses: string[]; pageErrors: string[] };

function collectRuntimeSignals(page: Page): RuntimeSignals {
  const signals: RuntimeSignals = { consoleErrors: [], failedRequests: [], failedResponses: [], pageErrors: [] };
  page.on("console", (message) => { if (message.type() === "error") signals.consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => signals.pageErrors.push(error.message));
  page.on("requestfailed", (request) => signals.failedRequests.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText ?? "unknown error"}`));
  page.on("response", (response) => { if (response.status() >= 400) signals.failedResponses.push(`${response.status()} ${response.url()}`); });
  return signals;
}

async function loadDemo(page: Page, kind: "kv" | "collaborative") {
  const frame = page.locator(`[data-demo-kind="${kind}"]`);
  await frame.scrollIntoViewIfNeeded();
  await expect(frame).toHaveAttribute("data-demo-ready", "true");
  return frame;
}

test("home and direct project routes load without runtime failures or overflow", async ({ page }) => {
  for (const route of ["/", "/work/concurrent-cpp-key-value-store", "/work/real-time-collaborative-workspace", "/poems"]) {
    const signals = collectRuntimeSignals(page);
    await page.goto(route, { waitUntil: "networkidle" });
    await page.locator("main").evaluate((element) => element.scrollIntoView({ block: "end" }));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `${route} has horizontal overflow`).toBeLessThanOrEqual(1);
    expect(signals.consoleErrors, `${route} browser console errors`).toEqual([]);
    expect(signals.pageErrors, `${route} uncaught page errors`).toEqual([]);
    expect(signals.failedRequests, `${route} failed requests`).toEqual([]);
    expect(signals.failedResponses, `${route} HTTP failures`).toEqual([]);
  }
});

test("the field-journal homepage preserves content and order", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: /Where logic meets imagination/ })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Explore Harsh's portfolio" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Making invoice updates reliable during a billing migration." })).toBeVisible();
  await expect(page.getByText("15%", { exact: true })).toBeVisible();
  await expect(page.getByText("2,000+", { exact: true })).toBeVisible();
  await expect(page.locator(".lab-record-1").getByRole("link", { name: /Open the working project record/ })).toHaveAttribute("href", "/work/concurrent-cpp-key-value-store");
  await expect(page.locator(".lab-record-2").getByRole("link", { name: /Open the working project record/ })).toHaveAttribute("href", "/work/real-time-collaborative-workspace");

  const order = await page.evaluate(() => ["intro", "experience", "work", "education", "poetry", "about"].map((id) => document.getElementById(id)?.offsetTop ?? -1));
  expect(order).toEqual([...order].sort((a, b) => a - b));
});

test("connection map exposes keyboard-accessible destinations and previews", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const map = page.getByRole("navigation", { name: "Explore Harsh's portfolio" });
  await expect(map.getByRole("link")).toHaveCount(6);
  await map.getByRole("link", { name: "Systems Lab" }).focus();
  await expect(page.locator(".map-caption")).toContainText("Concurrency, real-time collaboration, and evidence.");
  await expect(map.getByRole("link", { name: "Systems Lab" })).toHaveClass(/is-active/);
});

test("desktop hero keeps its primary actions and map in the opening viewport", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "The laptop composition is desktop-specific.");
  await page.goto("/", { waitUntil: "networkidle" });
  const selectors = [
    page.locator(".hero-actions").getByRole("link", { name: "Experience" }),
    page.getByRole("link", { name: "Resume", exact: true }).first(),
    page.locator(".connection-map"),
  ];
  for (const element of selectors) {
    await expect(element).toBeInViewport();
    const bounds = await element.boundingBox();
    expect(bounds).not.toBeNull();
    expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(900);
  }
});

test("experience details are keyboard accessible and content remains specific", async ({ page }) => {
  await page.goto("/#experience", { waitUntil: "networkidle" });
  const details = page.locator("#ninja-work details");
  const summary = details.locator("summary");
  await summary.focus();
  await summary.press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await expect(details.getByText(/transactional database updates/i)).toBeVisible();
  await expect(page.getByText(/Measurement notes are not included/i)).toBeVisible();
});

test("project guide connects reviewed questions to architecture steps", async ({ page }) => {
  await page.goto("/work/concurrent-cpp-key-value-store", { waitUntil: "networkidle" });
  const guide = page.locator(".project-assistant");
  await guide.getByRole("button", { name: "How does the server handle multiple clients?" }).click();
  await expect(guide.getByRole("heading", { name: "How does the server handle multiple clients?" })).toBeVisible();
  await expect(guide.locator(".assistant-answer p")).toContainText("bounded worker pool");
  await guide.getByRole("button", { name: /Show the concurrency boundary/ }).click();
  await expect(guide.locator('[data-node="engine"]')).toHaveClass(/is-active/);
  await expect(guide.getByText(/Step 4 of 4: engine/)).toBeVisible();

  await guide.getByRole("button", { name: "What would Harsh change if he built this again?" }).click();
  await expect(guide.getByText(/Multi-node coordination would remain future work/)).toBeVisible();
  await expect(guide.locator('[data-node="future"]')).toHaveClass(/is-future/);
});

test("key-value demo supports write, restart recovery, read, and delete", async ({ page }) => {
  await page.goto("/work/concurrent-cpp-key-value-store", { waitUntil: "networkidle" });
  const demo = await loadDemo(page, "kv");
  const result = demo.locator(".kv-command-readout strong");
  await demo.getByRole("button", { name: "SET", exact: true }).click();
  await expect(result).toContainText("value stored");
  await demo.getByRole("button", { name: "RESTART", exact: true }).click();
  await expect(result).toContainText("Recovered");
  await demo.getByRole("button", { name: "GET", exact: true }).click();
  await expect(result).toContainText("Harsh");
  await demo.getByRole("button", { name: "DEL", exact: true }).click();
  await expect(result).toContainText("key removed");
});

test("collaborative demo still synchronizes both editor panels", async ({ context, page }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/work/real-time-collaborative-workspace", { waitUntil: "networkidle" });
  const demo = await loadDemo(page, "collaborative");
  const harshEditor = demo.getByLabel("Harsh code editor");
  const guestEditor = demo.getByLabel("Guest code editor");
  const change = 'const message = "Evidence first";\nreturn message;';
  await harshEditor.fill(change);
  await expect(guestEditor).toHaveValue(change);
  await guestEditor.fill(`${change}\n// guest edit`);
  await expect(harshEditor).toHaveValue(`${change}\n// guest edit`);
  await demo.getByRole("button", { name: "Reset demo" }).click();
  await expect(harshEditor).toHaveValue(/const workspace/);
  if (testInfo.project.name === "mobile") {
    await demo.getByRole("tab", { name: "Architecture" }).click();
  }
  await expect(demo.getByRole("img", { name: /Client A connects bidirectionally/ })).toBeVisible();
});

test("all homepage local links resolve", async ({ page, request }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const hrefs = await page.locator("a[href]").evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href") ?? ""))]);
  expect(hrefs).not.toContain("");
  expect(hrefs).not.toContain("#");
  for (const href of hrefs) {
    if (href.startsWith("#")) {
      expect(await page.evaluate((selector) => Boolean(document.querySelector(selector)), href), `missing target ${href}`).toBe(true);
    } else if (!href.startsWith("mailto:") && new URL(href, page.url()).origin === new URL(page.url()).origin) {
      const response = await request.get(new URL(href, page.url()).toString(), { failOnStatusCode: false });
      expect(response.status(), `broken local link ${href}`).toBeLessThan(400);
    }
  }
});

test("mobile menu opens and closes with Escape", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "The menu is mobile-only.");
  await page.goto("/", { waitUntil: "networkidle" });
  const menu = page.locator("[data-mobile-nav]");
  const summary = menu.locator("summary");
  await summary.click();
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});

test("home, project, and poetry pages have no detectable WCAG A or AA violations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One accessibility pass per route is sufficient.");
  for (const route of ["/", "/work/concurrent-cpp-key-value-store", "/work/real-time-collaborative-workspace", "/poems"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations, `${route} accessibility violations`).toEqual([]);
  }
});
