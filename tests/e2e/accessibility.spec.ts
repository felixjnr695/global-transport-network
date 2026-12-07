import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { waitForIslands } from './helpers';

const routes = [
  '/',
  '/track/',
  '/quote/',
  '/services/',
  '/services/sea-freight/',
  '/contact/',
  '/legal/terms/',
  '/accessibility/',
  '/this-route-does-not-exist',
];

for (const route of routes) {
  test(`${route} has no axe violations`, async ({ page }) => {
    await page.goto(route);
    await waitForIslands(page);

    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}
