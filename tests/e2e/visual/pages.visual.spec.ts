/**
 * Visual Regression demo: each test attaches a screenshot named "<name>.visual.png". Veriqa compares it with the
 * approved one for the same name, browser and width (Visual Regression page): the first run gives "New" screenshots
 * to approve, later runs say "Changed" when the page looks different.
 *
 * VISUAL_BREAK=1 (workflow input "visual_break") changes the pages on purpose, to see Veriqa flag it.
 */
import { test, type Page, type TestInfo } from "@playwright/test";

const PAGES = [
  { name: "login", path: "/login", title: "Login page looks right" },
  { name: "register", path: "/register", title: "Register page looks right" },
];

async function snap(page: Page, testInfo: TestInfo, name: string) {
  if (process.env.VISUAL_BREAK) {
    // a visible change: the main button turns red and the heading moves
    await page.addStyleTag({
      content: 'button[type="submit"] { background: #dc2626 !important; } h1 { margin-top: 24px !important; }',
    });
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
