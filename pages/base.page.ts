import { Page, Locator, expect } from '@playwright/test';

// ── Base Page Object ───────────────────────────────────────────────────────────
// All page objects extend this class — shared utilities and wait strategies live here
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  // ── Navigation ─────────────────────────────────────────────────────────────
  async goto(path: string = '') {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ── Element interactions ───────────────────────────────────────────────────
  async click(locator: Locator, options?: { force?: boolean }) {
    await locator.waitFor({ state: 'visible' });
    await locator.click(options);
  }

  async fill(locator: Locator, value: string) {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }

  async selectOption(locator: Locator, value: string) {
    await locator.waitFor({ state: 'visible' });
    await locator.selectOption(value);
  }

  // ── Assertions ────────────────────────────────────────────────────────────
  async assertVisible(locator: Locator, message?: string) {
    await expect(locator, message).toBeVisible();
  }

  async assertText(locator: Locator, expected: string) {
    await expect(locator).toHaveText(expected);
  }

  async assertURL(pattern: string | RegExp) {
    await expect(this.page).toHaveURL(pattern);
  }

  // ── Utilities ─────────────────────────────────────────────────────────────
  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  getTitle(): Promise<string> {
    return this.page.title();
  }

  async scrollToElement(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }
}
