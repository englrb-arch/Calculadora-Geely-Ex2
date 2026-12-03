import { render, screen, userEvent, within } from '@testing-library/react-native';

import type { Recharge } from '../domain/recharge';
import { RechargesOverview } from './RechargesOverview';
import { setupRecharges } from './testUtils';

const older: Recharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-11-20',
  location: 'home',
  energyKwh: 30,
  costCents: 2700,
  odometerKm: 15200,
};
const newer: Recharge = {
  id: 'r2',
  vehicleId: 'v1',
  date: '2026-12-01',
  location: 'free',
  energyKwh: 12.5,
  costCents: 0,
  odometerKm: 15400,
};

async function renderOverview(options: Parameters<typeof setupRecharges>[0]) {
  const { wrapper } = await setupRecharges(options);
  const handlers = { onAdd: jest.fn(), onSelect: jest.fn(), onSetupVehicle: jest.fn() };
  await render(<RechargesOverview {...handlers} />, { wrapper });
  return handlers;
}

describe('RechargesOverview', () => {
  it('asks for the vehicle first when none is registered', async () => {
    const handlers = await renderOverview({ vehicle: null });

    expect(await screen.findByText('Cadastre seu veículo')).toBeOnTheScreen();
    await userEvent.setup().press(screen.getByRole('button', { name: 'Ir para Ajustes' }));

    expect(handlers.onSetupVehicle).toHaveBeenCalled();
  });

  it('invites the first recharge when there is none', async () => {
    const handlers = await renderOverview({});

    await userEvent.setup().press(await screen.findByRole('button', { name: 'Registrar recarga' }));

    expect(handlers.onAdd).toHaveBeenCalled();
  });

  it('lists recharges newest first and opens the one pressed', async () => {
    const handlers = await renderOverview({ recharges: [older, newer] });

    const items = await screen.findAllByRole('button', { name: /kWh/ });
    expect(items).toHaveLength(2);
    expect(within(items[0]!).getByText('01/12/2026')).toBeOnTheScreen();
    expect(within(items[0]!).getByText('Grátis', { exact: true })).toBeOnTheScreen();
    expect(within(items[1]!).getByText('Casa · 30,0 kWh')).toBeOnTheScreen();
    expect(within(items[1]!).getByText(/R\$\s0,90\/kWh/)).toBeOnTheScreen();
    expect(within(items[1]!).getByText('15.200 km')).toBeOnTheScreen();

    await userEvent.setup().press(items[1]!);

    expect(handlers.onSelect).toHaveBeenCalledWith('r1');
  });
});
