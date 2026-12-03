import { test, expect } from '@playwright/test';

test('codegen demo', async ({ page }) => {
  await page.goto('https://leaftaps.com/opentaps/control/main');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('democsr');
  await expect(page.getByRole('textbox', { name: 'Username' })).toHaveValue('democsr');
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa');
  await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('crmsfa');
  await page.getByRole('button', { name: 'Login' }).click();
});