import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  // ── Locators ────────────────────────────────────────────────────────────────
  private readonly usernameInput = this.page.getByLabel('Username');
  private readonly passwordInput = this.page.getByLabel('Password');
  private readonly submitButton  = this.page.getByRole('button', { name: /sign in/i });
  private readonly errorMessage  = this.page.getByRole('alert');
  private readonly rememberMe    = this.page.getByLabel('Remember me');

  constructor(page: Page) {
    super(page);
  }

  // ── Actions ─────────────────────────────────────────────────────────────────
  async navigate() {
    await this.goto('/login');
  }

  async login(username: string, password: string, rememberMe = false) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    if (rememberMe) await this.click(this.rememberMe);
    await this.click(this.submitButton);
    await this.waitForPageLoad();
  }

  async loginAsDefaultUser() {
    const username = process.env.TEST_USERNAME!;
    const password = process.env.TEST_PASSWORD!;
    await this.login(username, password);
  }

  // ── Assertions ──────────────────────────────────────────────────────────────
  async assertErrorDisplayed(message?: string) {
    await this.assertVisible(this.errorMessage);
    if (message) await this.assertText(this.errorMessage, message);
  }

  async assertOnLoginPage() {
    await this.assertURL(/\/login/);
    await this.assertVisible(this.submitButton);
  }
}
