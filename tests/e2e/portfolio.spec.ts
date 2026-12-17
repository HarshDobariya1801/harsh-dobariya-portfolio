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

async function expectNavigationIdle(page: Page) {
  await expect(page.locator("main")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-navigation-state", "idle");
  await expect(page.locator(".route-transition")).toHaveCount(0);
  const state = await page.evaluate(() => ({
    bodyOverflow: getComputedStyle(document.body).overflow,
    rootOverflow: getComputedStyle(document.documentElement).overflow,
    leaving: document.documentElement.classList.contains("is-room-departing") || document.documentElement.classList.contains("is-route-leaving"),
  }));
  expect(state.bodyOverflow).not.toBe("hidden");
  expect(state.rootOverflow).not.toBe("hidden");
  expect(state.leaving).toBe(false);
}

test("all rooms and direct project routes load without runtime failures or overflow", async ({ page }) => {
  for (const route of ["/", "/experience", "/work", "/education", "/poems", "/about", "/contact", "/work/concurrent-cpp-key-value-store", "/work/real-time-collaborative-workspace"]) {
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

test("the entrance is one immersive scene with real room routes", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Harsh Dobariya" })).toBeVisible();
  await expect(page.getByText("Software engineer.", { exact: true })).toBeVisible();
  await expect(page.getByText("Curious by nature.", { exact: true })).toBeVisible();
  const rooms = page.getByRole("navigation", { name: "Living archive rooms" });
  await expect(rooms.getByRole("link")).toHaveCount(6);
  await expect(rooms.getByRole("link", { name: /Experience/ })).toHaveAttribute("href", "/experience");
  await expect(rooms.getByRole("link", { name: /Systems Lab/ })).toHaveAttribute("href", "/work");
  expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBeLessThanOrEqual(2);
});

test("living archive exposes keyboard-accessible spatial destinations", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const archive = page.getByRole("navigation", { name: "Living archive rooms" });
  await archive.getByRole("link", { name: /Systems Lab/ }).focus();
  await expect(archive.getByRole("link", { name: /Systems Lab/ })).toHaveClass(/is-active/);
});

test("desktop entrance keeps identity and sculpture in the opening viewport", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "The laptop composition is desktop-specific.");
  await page.goto("/", { waitUntil: "networkidle" });
  const selectors = [page.getByRole("heading", { name: "Harsh Dobariya" }), page.locator(".archive-stage"), page.getByRole("navigation", { name: "Living archive rooms" })];
  for (const element of selectors) {
    await expect(element).toBeInViewport();
    const bounds = await element.boundingBox();
    expect(bounds).not.toBeNull();
    expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(900);
  }
});

test("experience selector is keyboard accessible and content remains specific", async ({ page }) => {
  await page.goto("/experience", { waitUntil: "networkidle" });
  const community = page.getByRole("tab", { name: /Community Dreams/ });
  const ninja = page.getByRole("tab", { name: /Ninja Technolabs/ });
  await community.focus();
  await expect(community).toHaveAttribute("aria-selected", "true");
  await community.press("ArrowRight");
  await expect(ninja).toHaveAttribute("aria-selected", "true");
  await ninja.click();
  await expect(page.getByText(/transactional updates/i).first()).toBeVisible();
  await expect(page.getByText(/Measurement notes are not included/i)).toBeVisible();
});

test("legacy homepage hashes continue to resolve to real rooms", async ({ page }) => {
  await page.goto("/#education", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/education$/);
  await expect(page.getByRole("heading", { name: "From Gujarat to Arizona." })).toBeVisible();
});

test("room navigation supports direct movement and browser history", async ({ page }, testInfo) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("navigation", { name: "Living archive rooms" }).getByRole("link", { name: /Experience/ }).click();
  await expect(page).toHaveURL(/\/experience$/);
  if (testInfo.project.name === "desktop") {
    await page.getByRole("navigation", { name: "Room navigator" }).getByRole("link", { name: "Education" }).click();
  } else {
    await page.locator("[data-mobile-nav] summary").click();
    await page.getByRole("navigation", { name: "Mobile exhibition rooms" }).getByRole("link", { name: "Education" }).click();
  }
  await expect(page).toHaveURL(/\/education$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/experience$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expectNavigationIdle(page);
  await page.goForward();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading", { name: "Engineering in practice." })).toBeVisible();
  await expectNavigationIdle(page);
});

test("reduced motion skips the scene transition without blocking navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".route-transition")).toHaveCount(0);
  await page.getByRole("navigation", { name: "Living archive rooms" }).getByRole("link", { name: /About/ }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expectNavigationIdle(page);
});

test("history and parent navigation cannot leave an opaque transition behind", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One full browser-history matrix is sufficient.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const signals = collectRuntimeSignals(page);

  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("navigation", { name: "Living archive rooms" }).getByRole("link", { name: /Experience/ }).click();
  await expect(page.getByRole("heading", { name: "Engineering in practice." })).toBeVisible();
  await expectNavigationIdle(page);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Harsh Dobariya" })).toBeVisible();
  await expectNavigationIdle(page);
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Engineering in practice." })).toBeVisible();
  await expectNavigationIdle(page);

  await page.goto("/work", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Enter this project" }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Concurrent C++ Key-Value Store" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Built to be understood." })).toBeVisible();
  await expectNavigationIdle(page);

  await page.goto("/poems", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Read the featured poem" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "उस पते पर कोई नहीं था" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Words left unsaid." })).toBeVisible();
  await expectNavigationIdle(page);

  expect(signals.consoleErrors).toEqual([]);
  expect(signals.pageErrors).toEqual([]);
});

test("room navigator, entrance link, refresh, and interrupted navigation remain usable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One navigation stress pass is sufficient.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/experience", { waitUntil: "networkidle" });
  await expect(page.getByRole("link", { name: "Return to entrance" }).first()).toHaveAttribute("href", "/");
  await page.getByRole("navigation", { name: "Room navigator" }).getByRole("link", { name: "Systems Lab" }).click();
  await expect(page.getByRole("heading", { name: "Built to be understood." })).toBeVisible();
  await expectNavigationIdle(page);
  await page.goBack();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Built to be understood." })).toBeVisible();
  await expectNavigationIdle(page);
  await page.reload({ waitUntil: "networkidle" });
  await expectNavigationIdle(page);
  await page.getByRole("link", { name: "Return to entrance" }).first().click();
  await expect(page.getByRole("heading", { name: "Harsh Dobariya" })).toBeVisible();
  await expectNavigationIdle(page);
});

test("project parent links use deterministic destinations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One parent-navigation pass is sufficient.");
  await page.goto("/work/concurrent-cpp-key-value-store", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "All projects" }).first().click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole("heading", { name: "Built to be understood." })).toBeVisible();
  await expectNavigationIdle(page);
});

test("education selector preserves both academic records", async ({ page }) => {
  await page.goto("/education", { waitUntil: "networkidle" });
  await expect(page.getByText("3.5 / 4.0", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: /Gujarat Technological University/ }).click();
  await expect(page.getByText("8.00 / 10", { exact: true })).toBeVisible();
  await expect(page.getByText(/Ranked first in college/)).toBeVisible();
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
  await expect(menu.getByRole("link", { name: "Entrance" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});

test("rooms, project, and poetry pages have no detectable WCAG A or AA violations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One accessibility pass per route is sufficient.");
  for (const route of ["/", "/experience", "/work", "/education", "/about", "/contact", "/work/concurrent-cpp-key-value-store", "/work/real-time-collaborative-workspace", "/poems"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations, `${route} accessibility violations`).toEqual([]);
  }
});
