import { expect, test } from "@/core/fixtures/login.fixture";
import { Logger } from "@/core/utils/logger.util";

/**
 * Self-Healing demo: fails until the fix that Veriqa proposes is merged. The locator is written here and not in
 * LoginPage, because Veriqa edits the spec file that failed. To run the demo again, undo the merged fix.
 */
test.describe("Veriqa Login: password field", () => {
  test("The typed password can be shown", { tag: ["@healing-demo"] }, async ({ loginPage, page }) => {
    await loginPage.passwordInput.fill("Demo-Password-1");

    Logger.info("Showing the typed password");
    await page.getByRole("button", { name: "View password" }).click({ timeout: 10_000 });

    await expect(loginPage.passwordInput).toHaveAttribute("type", "text");
    Logger.success("The password is readable");
  });
});
