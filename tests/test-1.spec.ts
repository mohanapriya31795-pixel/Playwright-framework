import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('shoes');
  await page.getByRole('button', { name: 'shoes for woman' }).click();
  await page.getByRole('link', { name: 'ASIAN Women\'s FIREFLY-09' }).first().click();
  await page.getByRole('radio', { name: '5 UK' }).click();
  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
});