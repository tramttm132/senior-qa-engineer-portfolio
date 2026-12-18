
import { test, expect } from '@playwright/test';

test('Setup verification - SauceDemo is accessible', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle('Swag Labs');

  await expect(
    page.getByTestId('username')
  ).toBeVisible();

  await expect(
    page.getByTestId('password')
  ).toBeVisible();

  await expect(
    page.getByTestId('login-button')
  ).toBeVisible();

});
