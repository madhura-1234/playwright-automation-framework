import { test, expect } from '@playwright/test';

test('Check product listing is visible', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
   const products = page.locator('.inventory_item');
   const count = await products.count();
  expect(count).toBeGreaterThan(0);

});

