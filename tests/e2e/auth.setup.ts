import { test as setup, expect } from '@playwright/test';

// This setup file runs before E2E tests and saves authentication state
setup('authenticate', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel('Username').fill(process.env.TEST_USERNAME!);
  await page.getByLabel('Password').fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: /sign in/i }).click();

  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({ path: '.auth/user.json' });
});
