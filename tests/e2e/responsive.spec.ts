import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'landscape phone', width: 844, height: 390 },
];

for (const viewport of viewports) {
  test(`${viewport.name}: no horizontal overflow and persistent primary actions`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    await expect(page.getByRole('link', { name: 'Track', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Request a quote|^Quote$/ }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact', exact: true }).first()).toBeVisible();

    await page.goto('/services/');
    const detailOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(detailOverflow).toBeLessThanOrEqual(1);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}
