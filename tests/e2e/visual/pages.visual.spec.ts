/**
 * Visual Regression demo: each test attaches a screenshot named "<name>.visual.png". Veriqa compares it with the
 * approved one for the same name, browser and width (Visual Regression page): the first run gives "New" screenshots
 * to approve, later runs say "Changed" when the page looks different.
 *
 * VISUAL_BREAK=<number> changes both pages on purpose, to see Veriqa flag it. CI passes its run number and every
 * number gives another colour: a run differs from the approved one even after an earlier change was approved.
 * Untick the workflow input "visual_break" to send the real pages.
 */
import { test, type Page, type TestInfo } from "@playwright/test";

const PAGES = [
  { name: "login", path: "/login", title: "Login page looks right" },
  { name: "register", path: "/register", title: "Register page looks right" },
];

/** Only touches what the screenshot shows on both pages: the sign-up button is below the fold, the heading is not. */
function breakingCss(run: number) {
  const accent = `hsl(${(run * 47) % 360} 75% 42%)`;
  // neighbouring hues look the same to the comparison, so the heading moves by another distance too
  const space = 12 + (run % 13) * 3;
  return `h1 { color: ${accent} !important; padding-top: ${space}px !important; } button[type="submit"] { background: ${accent} !important; }`;
}

async function snap(page: Page, testInfo: TestInfo, name: string) {
  if (process.env.VISUAL_BREAK) {
    await page.addStyleTag({ content: breakingCss(Number(process.env.VISUAL_BREAK) || 1) });
  }
  await testInfo.attach(`${name}.visual.png`, {
    body: await page.screenshot({ animations: "disabled", caret: "hide" }),
    contentType: "image/png",
  });
}

test.describe("Visual", () => {
  // the same size every time, or every screenshot would count as different
  test.use({ viewport: { width: 1366, height: 768 } });

  for (const p of PAGES) {
    test(p.title, { tag: ["@visual"] }, async ({ page }, testInfo) => {
      // not "networkidle": the app keeps a request open, so the page is never quite idle
      await page.goto(p.path, { waitUntil: "load" });
      await page.locator("form").first().waitFor();
      // let fonts and entrance animations settle
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500);
      await snap(page, testInfo, p.name);
    });
  }
});
