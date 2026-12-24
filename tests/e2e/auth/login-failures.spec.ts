/**
 * Demo for Veriqa AI Failure Analysis: these tests fail on purpose.
 * - Two tests wait for an SSO button the login page does not have (same cause → one failure cluster, 2 tests).
 * - One test expects a different error message than the app shows (assertion mismatch).
 * Delete this file to make the pipeline green again.
 */
import { expect, type Page } from "@playwright/test";
import { test } from "@/core/fixtures/login.fixture";
import users from "@/test-data/auth/users.json";

/** The SSO entry point these tests expect on the login page. */
async function expectSsoButton(page: Page) {
  const sso = page.getByRole("button", { name: "Continue with Okta SSO" });
  await expect(sso).toBeVisible({ timeout: 5_000 });
  return sso;
}

test.describe("Veriqa Login — SSO and error copy", () => {
  test(
    "SSO: login page offers Okta single sign-on",
    { tag: ["@demo-failure", "@sso"] },
    async ({ page }) => {
      await expectSsoButton(page);
    },
  );

  test(
    "SSO: Okta button redirects to the identity provider",
    { tag: ["@demo-failure", "@sso"] },
    async ({ page }) => {
      const sso = await expectSsoButton(page);
      await sso.click();
      await expect(page).toHaveURL(/okta\.com/);
    },
  );

  test(
    "Wrong password shows the account-locked message",
    { tag: ["@demo-failure", "@regression"] },
    async ({ loginPage }) => {
      await loginPage.login(
        users.invalidCredentials.email,
        users.invalidCredentials.password,
      );
      await expect(loginPage.alertBanner).toHaveText(
        "Your account has been locked for 15 minutes.",
        { timeout: 8_000 },
      );
    },
  );
});
