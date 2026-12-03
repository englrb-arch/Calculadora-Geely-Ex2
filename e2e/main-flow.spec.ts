import { readFile } from 'node:fs/promises';

import { expect, onActiveScreen, registerVehicle, test } from './fixtures';

test('a new user sets up the car, records costs and sees the cost per km', async ({ page }) => {
  const screen = onActiveScreen(page);

  await page.goto('/');
  await expect(screen.text('Cadastre seu veículo')).toBeVisible();

  await registerVehicle(page);

  await screen.tab(/Recargas/).click();
  await screen.button('Registrar recarga').click();
  await screen.field('Data').fill('');
  await screen.field('Data').pressSequentially('20112026');
  await screen.field('Energia (kWh)').fill('30');
  await screen.field('Valor pago (R$)').fill('27');
  await screen.field('Odômetro (km)').fill('15300');
  await screen.button('Salvar').click();
  await expect(screen.button(/20\/11\/2026/)).toBeVisible();

  await screen.tab(/Gastos/).click();
  await screen.button('Registrar gasto').click();
  await screen.field('Valor (R$)').fill('100');
  await screen.button('Salvar').click();
  await expect(screen.button(/Manutenção/)).toBeVisible();

  // 300 km; R$ 27,00 of energy and R$ 100,00 of maintenance.
  await screen.tab(/Painel/).click();
  await expect(screen.text(/R\$\s0,42\/km/)).toBeVisible();
  await expect(screen.text(/R\$\s0,09\/km/)).toBeVisible();
  await expect(screen.text('10,0 kWh/100km')).toBeVisible();

  // Data survives a reload.
  await page.reload();
  await expect(screen.text(/R\$\s0,42\/km/)).toBeVisible();
});

test('recharges are exported as a CSV download', async ({ page }) => {
  const screen = onActiveScreen(page);
  await registerVehicle(page);

  await screen.tab(/Recargas/).click();
  await screen.button('Registrar recarga').click();
  await screen.field('Data').fill('');
  await screen.field('Data').pressSequentially('20112026');
  await screen.field('Energia (kWh)').fill('30,5');
  await screen.field('Valor pago (R$)').fill('27,45');
  await screen.field('Odômetro (km)').fill('15300');
  await screen.button('Salvar').click();
  await expect(screen.button(/20\/11\/2026/)).toBeVisible();

  await screen.tab(/Ajustes/).click();
  const downloadPromise = page.waitForEvent('download');
  await screen.button('Exportar recargas (CSV)').click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/^recargas-\d{4}-\d{2}-\d{2}\.csv$/);
  const content = await readFile(await download.path(), 'utf8');
  expect(content).toContain('20/11/2026;Casa;30,5;27,45;0,90;15300;;');
});

test('a deep link to a screen opens it directly', async ({ page }) => {
  const screen = onActiveScreen(page);
  await page.goto('/expenses');
  await expect(screen.text('Cadastre seu veículo')).toBeVisible();
});
