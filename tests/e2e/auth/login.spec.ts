import { test } from "@/core/fixtures/login.fixture";
import { URL } from "@/core/constants/url.constant";
import { AssertionUtil } from "@/core/utils/assertion.util";
import { Logger } from "@/core/utils/logger.util";
import users from "@/test-data/auth/users.json";

test.describe("Veriqa Login", () => {
  test(
    "Email: Valid, Password: Valid -> Outcome: Success",
    {
      tag: ["@SD352498", "@smoke"],
    },
    async ({ loginPage, page }) => {
      const email = process.env.TEST_USER_EMAIL;
      const password = process.env.TEST_USER_PASSWORD;
      test.skip(
        !email || !password,
        "Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env.staging or GitHub Secrets",
      );

      Logger.info("Logging in with valid Veriqa credentials");
      await loginPage.login(email!, password!);
      await AssertionUtil.hasUrl(page, new RegExp(`${URL.PROJECTS}$`));
      Logger.success("Redirected to /projects after login");
    },
  );

  test(
    "Email: Wrong, Password: Valid -> Outcome: Generic error message",
    {
      tag: ["@SD108816", "@regression"],
    },
    async ({ loginPage }) => {
      Logger.info("Submitting invalid email/password");
      await loginPage.login(
        users.invalidCredentials.email,
        users.invalidCredentials.password,
      );
      await AssertionUtil.isVisible(loginPage.alertBanner);
      Logger.success("Error alert displayed for invalid credentials");
    },
  );

  test(
    "Validation error for email missing '@' symbol",
    {
      tag: ["@SD343726", "@regression"],
    },
    async ({ loginPage }) => {
      Logger.info("Submitting email without '@' symbol");
      await loginPage.login(
        users.malformedEmail.email,
        users.malformedEmail.password,
      );
      await AssertionUtil.isVisible(loginPage.invalidEmailError);
      Logger.success("Invalid email format validation displayed");
    },
  );
});
