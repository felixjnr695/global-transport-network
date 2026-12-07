import { expect, test } from '@playwright/test';
import { waitForIslands } from './helpers';

test('motion controls persist and respond to the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await waitForIslands(page);

  const controls = page.getByRole('group', { name: 'Motion preferences' });
  const reduce = controls.getByRole('button').nth(0);
  const pause = controls.getByRole('button').nth(1);
  await expect(reduce).toHaveAttribute('aria-pressed', 'false');

  await reduce.focus();
  await page.keyboard.press('Enter');
  await expect(reduce).toHaveAttribute('aria-pressed', 'true');
  await expect(reduce).toHaveAttribute('aria-label', 'Restore motion');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

  await pause.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await expect(pause).toHaveAttribute('aria-label', 'Resume motion');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await expect(pause).toHaveAttribute('aria-label', 'Resume motion');
});

test('operating system reduced motion is respected without a stored choice', async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await context.close();
});
