import type { Locator, Page } from '@playwright/test';

/**
 * On the web, screens of inactive tabs stay mounted but `inert`. These helpers only match
 * elements on the active screen, as a user would see them.
 */
export function onActiveScreen(page: Page) {
  const active = page.locator(':not([inert] *)');
  return {
    button: (name: string | RegExp): Locator => page.getByRole('button', { name }).and(active),
    radio: (name: string): Locator => page.getByRole('radio', { name }).and(active),
    field: (label: string): Locator => page.getByLabel(label, { exact: true }).and(active),
    text: (text: string | RegExp): Locator => page.getByText(text).and(active),
    tab: (name: RegExp): Locator => page.getByRole('tab', { name }),
  };
}

export async function registerVehicle(page: Page) {
  const screen = onActiveScreen(page);
  await page.goto('/settings');
  await screen.field('Nome').fill('Geely EX2');
  await screen.field('Capacidade da bateria (kWh)').fill('39,4');
  await screen.field('Odômetro inicial (km)').fill('15000');
  await screen.button('Salvar').first().click();
  await screen.text('Veículo salvo.').waitFor();
}

export { expect, test } from '@playwright/test';
