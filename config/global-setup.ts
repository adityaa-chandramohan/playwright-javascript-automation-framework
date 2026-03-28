import { chromium, FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const AUTH_FILE = '.auth/user.json';

async function globalSetup(config: FullConfig) {
  // Ensure auth directory exists
  fs.mkdirSync('.auth', { recursive: true });
  fs.mkdirSync('test-results/screenshots', { recursive: true });

  // Skip auth setup if storage state already exists and is fresh (< 1hr old)
  if (fs.existsSync(AUTH_FILE)) {
    const stats = fs.statSync(AUTH_FILE);
    const ageMs = Date.now() - stats.mtimeMs;
    if (ageMs < 60 * 60 * 1000) {
      console.log('[global-setup] Reusing existing auth state.');
      return;
    }
  }

  const baseURL = config.projects[0]?.use?.baseURL ?? 'http://localhost:3000';
  const browser = await chromium.launch();
  const page    = await browser.newPage();

  console.log('[global-setup] Authenticating and saving storage state...');

  await page.goto(`${baseURL}/login`);
  await page.getByLabel('Username').fill(process.env.TEST_USERNAME ?? '');
  await page.getByLabel('Password').fill(process.env.TEST_PASSWORD ?? '');
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.waitForURL('**/dashboard');

  await page.context().storageState({ path: AUTH_FILE });
  await browser.close();

  console.log('[global-setup] Auth state saved.');
}

export default globalSetup;
