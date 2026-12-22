import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { questions } from "../src/content/evidence";
import { profile } from "../src/content/profile";

test("resume downloads as a real PDF", async ({ page, request }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Download resume (PDF)" }).first();
  await expect(link).toHaveAttribute("href", profile.resume);
  const res = await request.get(profile.resume);
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("each question shows its evidence and answer", async ({ page }) => {
  await page.goto("/");
  for (const q of questions) {
    await page.getByRole("button", { name: q.ask }).click();
    await expect(page.getByText(q.answer)).toBeVisible();
    await expect(page.locator(".check-result li")).toHaveCount(q.evidence.length);
  }
});

test("old contact details are gone", async ({ page }) => {
  await page.goto("/");
  const html = await page.content();
  for (const old of ["vivek15292001", "vivek2911/", "2911vivek", "7535830482"]) expect(html).not.toContain(old);
});

test("no accessibility violations and no sideways scroll", async ({ page }) => {
  await page.goto("/");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBe(0);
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
