import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { questions } from "../src/content/evidence";
import { profile } from "../src/content/profile";
import { redact } from "../src/lib/redact";

test("resume downloads as a real PDF", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Download resume (PDF)" }).first()).toHaveAttribute("href", profile.resume);
  const res = await request.get(profile.resume);
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("each question plays through to its answer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".run")).toHaveAttribute("data-ready", "true");
  for (const q of questions) {
    await page.getByRole("button", { name: q.ask }).click();
    const panel = page.locator('.run-panel[data-active="true"]');
    await expect(panel.locator(".answer")).toHaveAttribute("data-in", "true");
    await expect(panel.locator(".answer")).toHaveText(q.answer);
    await expect(panel.locator("li")).toHaveCount(q.evidence.length);
  }
});

test("redactor removes secrets and keeps the rest", () => {
  const parts = redact("Key AKIAIOSFODNN7EXAMPLE, db postgres://bob:hunter2@host/x, mail a.b@example.com ok");
  expect(parts.filter((p) => p.kind).map((p) => p.text)).toEqual(["AKIAIOSFODNN7EXAMPLE", "hunter2", "a.b@example.com"]);
  expect(redact("Why is this bucket public?")).toEqual([{ text: "Why is this bucket public?" }]);
});

test("redactor updates as you type", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("What someone types").fill("token ghp_abcdefghijklmnopqrstuvwxyz0123");
  await expect(page.locator(".redactor-out")).toHaveText("token GitHub token removed");
});

test("cloud platform demo refuses to answer without evidence", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Did anyone log in from a new country?" }).click();
  await expect(page.locator(".mcp-answer")).toHaveAttribute("data-verified", "false");
  await expect(page.locator(".mcp-answer p")).toContainText("Can’t say");
});

test("router demo and skill tabs respond", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Hi, how are you?" }).click();
  await expect(page.getByText("Skips the planner")).toBeVisible();
  await page.getByRole("tab", { name: "Agents" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "LLM engineering" })).toBeFocused();
  await expect(page.getByText("Structured outputs")).toBeVisible();
});

test("old contact details are gone", async ({ page }) => {
  await page.goto("/");
  const html = await page.content();
  for (const old of ["vivek15292001", "vivek2911/", "2911vivek", "7535830482", "Dhanush"]) expect(html).not.toContain(old);
});

test("no accessibility violations and no sideways scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".run")).toHaveAttribute("data-ready", "true");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test("content is readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".run-panel").first().locator(".answer")).toHaveCSS("opacity", "1");
  await expect(page.getByText("An estimated 70% less effort")).toBeVisible();
  await context.close();
});

test("in-page links have a target", async ({ page }) => {
  await page.goto("/");
  const missing = await page.$$eval('a[href^="#"]', (links) =>
    links.map((a) => a.getAttribute("href")!.slice(1)).filter((id) => !document.getElementById(id)),
  );
  expect(missing).toEqual([]);
});

test("unknown pages return the 404 page", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

test("blog is linked from the menu, the intro and the contact section", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(`a[href="${profile.blog}"]`)).toHaveCount(3);
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Blog" })).toBeVisible();
});
