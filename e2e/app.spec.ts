import { expect, test } from '@playwright/test';

test('redirects root to clinical dashboard and switches mobile tabs', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/tabs\/dashboard/);
  await expect(page.getByText('Panorama metabólico')).toBeVisible();

  await page.getByRole('tab', { name: 'Pacientes' }).click();
  await expect(page).toHaveURL(/\/tabs\/pacientes/);

  await page.getByRole('tab', { name: 'Nutrición' }).click();
  await expect(page).toHaveURL(/\/tabs\/nutricion/);
});
