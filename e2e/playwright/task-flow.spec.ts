import { test, expect } from '@playwright/test';

test('create task flow', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.click('text=New Task');
  await page.fill('input', 'Playwright Task');
  await page.click('text=Save');
  await expect(page.locator('text=Playwright Task')).toBeVisible();
});