import { expect, test } from '@playwright/test';
import { waitForIslands } from './helpers';

test('tracking form validates and reports an honest empty state', async ({ page }) => {
  await page.goto('/track/');
  await waitForIslands(page);

  await page.getByRole('button', { name: 'Check tracking' }).click();
  await expect(page.getByText('Enter your tracking reference.')).toBeVisible();

  const reference = page.getByLabel('Tracking reference');
  await reference.fill('abc');
  await page.getByRole('button', { name: 'Check tracking' }).click();
  await expect(page.getByText(/between 4 and 40 characters/)).toBeVisible();

  await reference.fill('GTN-1234');
  await page.getByRole('button', { name: 'Check tracking' }).click();
  await expect(page.locator('.form-status__title')).toHaveText('Tracking not connected');
  await expect(page.locator('.form-status')).toContainText(
    'Tracking is not connected yet. No live shipment data can be shown, and your reference has not been sent anywhere.',
  );
});

test('quote form validates and never claims a request was sent', async ({ page }) => {
  await page.goto('/quote/');
  await waitForIslands(page);

  await page.getByLabel('Your name').fill('Ada Lovelace');
  await page.getByLabel('Email address').fill('not-an-email');
  await page.getByLabel('Origin').fill('Rotterdam');
  await page.getByLabel('Destination').fill('Lisbon');
  await page.getByLabel('Preferred transport mode').selectOption('air');
  await page
    .getByLabel('Shipment details')
    .fill('Two pallets of printed materials, approximately 400 kilograms.');

  await page.getByRole('button', { name: 'Prepare quote request' }).click();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();

  await page.getByLabel('Email address').fill('ada@example.com');
  await page.getByRole('button', { name: 'Prepare quote request' }).click();
  await expect(page.locator('.form-status__title')).toHaveText('Quote request not sent');
  await expect(page.locator('.form-status')).toContainText(
    'Quote requests are not connected to a receiving service yet. Your details have not been sent or stored.',
  );
});

test('contact form validates and never claims a message was sent', async ({ page }) => {
  await page.goto('/contact/');
  await waitForIslands(page);

  await page.getByLabel('Your name').fill('Grace Hopper');
  await page.getByLabel('Email address').fill('grace@example.com');
  await page.getByLabel('Topic').selectOption('accessibility');
  await page.getByLabel('Message').fill('Short');

  await page.getByRole('button', { name: 'Prepare message' }).click();
  await expect(page.getByText('Add a little more detail.')).toBeVisible();

  await page.getByLabel('Message').fill('I found a keyboard focus issue on the services page.');
  await page.getByRole('button', { name: 'Prepare message' }).click();
  await expect(page.locator('.form-status__title')).toHaveText('Message not sent');
  await expect(page.locator('.form-status')).toContainText(
    'Messages are not connected to a receiving service yet. Your details have not been sent or stored.',
  );
});
