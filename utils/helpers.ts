import { Page, APIResponse } from '@playwright/test';
import { expect } from '@playwright/test';

// ── Wait helpers ───────────────────────────────────────────────────────────────
export async function waitForNetworkIdle(page: Page, timeout = 5000) {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function retryUntil<T>(
  fn: () => Promise<T>,
  condition: (result: T) => boolean,
  { retries = 3, interval = 1000 } = {}
): Promise<T> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const result = await fn();
    if (condition(result)) return result;
    if (attempt < retries) await new Promise(r => setTimeout(r, interval));
  }
  throw new Error(`Condition not met after ${retries} retries`);
}

// ── API response helpers ───────────────────────────────────────────────────────
export async function assertApiSuccess(response: APIResponse) {
  expect(response.ok(), `Expected 2xx but got ${response.status()}`).toBeTruthy();
}

export async function assertApiStatus(response: APIResponse, status: number) {
  expect(response.status()).toBe(status);
}

export async function getResponseBody<T>(response: APIResponse): Promise<T> {
  return response.json() as Promise<T>;
}

// ── Date helpers ──────────────────────────────────────────────────────────────
export const formatDate = (date: Date = new Date()) =>
  date.toISOString().split('T')[0];

// ── Environment guard ─────────────────────────────────────────────────────────
export function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Required env var ${key} is not set`);
  return value;
}
