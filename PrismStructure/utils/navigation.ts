import { Locator, Page } from '@playwright/test';

const DEFAULT_TIMEOUT = 25000;
const DEFAULT_RETRIES = 3;

export async function gotoAndWait(
  page: Page,
  path: string,
  readyLocator: Locator,
  options?: { timeout?: number; retries?: number }
): Promise<void> {
  const timeout = options?.timeout ?? DEFAULT_TIMEOUT;
  const retries = options?.retries ?? DEFAULT_RETRIES;
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await page.goto(path, { waitUntil: 'commit', timeout });
      await readyLocator.waitFor({ state: 'visible', timeout: 15000 });
      return;
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await page.waitForTimeout(1000 * attempt);
      }
    }
  }

  throw lastError;
}
