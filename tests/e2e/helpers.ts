import type { Page } from '@playwright/test';

export async function waitForIslands(page: Page): Promise<void> {
  try {
    await page.waitForFunction(
      () =>
        Array.from(document.querySelectorAll('astro-island')).every(
          (island) => !island.hasAttribute('ssr'),
        ),
      undefined,
      { timeout: 15_000 },
    );
  } catch {
    await page.waitForLoadState('networkidle');
  }
}
