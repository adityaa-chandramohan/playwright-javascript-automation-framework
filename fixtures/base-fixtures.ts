import { test as base, Page, APIRequestContext } from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { NavigationPage } from '@pages/navigation.page';

// ── Fixture type declarations ──────────────────────────────────────────────────
type PageFixtures = {
  loginPage: LoginPage;
  navigationPage: NavigationPage;
  authenticatedPage: Page;
  apiContext: APIRequestContext;
};

// ── Extended test with custom fixtures ────────────────────────────────────────
export const test = base.extend<PageFixtures>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  navigationPage: async ({ page }, use) => {
    await use(new NavigationPage(page));
  },

  // Provides a pre-authenticated page using saved storage state
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: '.auth/user.json',
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  // Provides an API request context with auth headers
  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || process.env.BASE_URL,
      extraHTTPHeaders: {
        'Authorization': `Bearer ${process.env.API_TOKEN}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
    await use(context);
    await context.dispose();
  },
});

export { expect } from '@playwright/test';
