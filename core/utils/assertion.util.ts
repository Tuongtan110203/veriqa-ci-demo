import { expect, type Locator, type Page } from "@playwright/test";

export class AssertionUtil {
  static async hasUrl(page: Page, expected: string | RegExp) {
    await expect(page).toHaveURL(expected);
  }

  static async isVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  static async hasText(locator: Locator, expected: string | RegExp) {
    await expect(locator).toHaveText(expected);
  }

  static async hasAttribute(
    locator: Locator,
    attribute: string,
    expected: string | RegExp,
  ) {
    await expect(locator).toHaveAttribute(attribute, expected);
  }
}
