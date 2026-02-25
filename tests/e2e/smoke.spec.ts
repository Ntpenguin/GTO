import { expect, test } from '@playwright/test';

test('loads landing page and key sections', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'GTO Beginner Trainer' })).toBeVisible();
  await expect(page.getByText('Beginner mode: start here')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cash' })).toBeVisible();
});
