import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "@/pages/base.page";
import { URL } from "@/core/constants/url.constant";

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly alertBanner: Locator;
  readonly emailError: Locator;
  readonly invalidEmailError: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator("#email");
    this.passwordInput = page.locator("#password");
    this.signInButton = page.getByRole("button", { name: "Sign in", exact: true });
    this.alertBanner = page.locator('[role="alert"]');
    this.emailError = page.getByText("Enter your work email.");
    this.invalidEmailError = page.getByText("That doesn't look like a valid email.");
    this.passwordError = page.getByText("Enter your password.");
  }

  async navigate() {
    await this.goto(URL.LOGIN);
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async submitEmpty() {
    await this.signInButton.click();
  }
}
