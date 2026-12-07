import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/track/',
  '/quote/',
  '/services/',
  '/services/sea-freight/',
  '/services/air-freight/',
  '/services/road-freight/',
  '/services/customs-logistics/',
  '/about/',
  '/contact/',
  '/support/',
  '/support/tracking-help/',
  '/legal/terms/',
  '/legal/privacy/',
  '/legal/cookies/',
  '/legal/restricted-items/',
  '/legal/claims/',
  '/accessibility/',
  '/careers/',
  '/404/',
];

test.describe('route inventory', () => {
  for (const route of routes) {
    test(`${route} renders a page heading`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response).not.toBeNull();
      expect([200, 404]).toContain(response?.status());
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1').first()).toBeVisible();
    });
  }

  test('unknown routes use the custom 404 page', async ({ page }) => {
    const response = await page.goto('/this-route-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'This route has no destination',
    );
  });
});

test('homepage has seven static scenes and a cinematic skip link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main > section[aria-labelledby]')).toHaveCount(7);
  await expect(page.locator('#destination')).toBeVisible();

  await page.keyboard.press('Tab');
  const activeText = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  expect(activeText).toContain('Skip cinematic experience');
});

test('core content is readable with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Your World.');
  await expect(page.getByText('An illustrative journey')).toBeVisible();

  await page.goto('/track/');
  await expect(page.getByLabel('Tracking reference')).toBeVisible();
  await expect(page.getByText(/Nothing entered here is transmitted or stored/)).toBeVisible();

  await context.close();
});
