import { render, screen, userEvent, within } from '@testing-library/react-native';

import type { Expense } from '../domain/expense';
import { ExpensesOverview } from './ExpensesOverview';
import { setupExpenses } from './testUtils';

const insurance: Expense = {
  id: 'e1',
  vehicleId: 'v1',
  date: '2026-03-01',
  category: 'insurance',
  amountCents: 250000,
  description: 'Seguro anual',
};
const tires: Expense = {
  id: 'e2',
  vehicleId: 'v1',
  date: '2026-06-15',
  category: 'tires',
  amountCents: 180000,
};

async function renderOverview(options: Parameters<typeof setupExpenses>[0]) {
  const { wrapper } = await setupExpenses(options);
  const handlers = { onAdd: jest.fn(), onSelect: jest.fn(), onSetupVehicle: jest.fn() };
  await render(<ExpensesOverview {...handlers} />, { wrapper });
  return handlers;
}

describe('ExpensesOverview', () => {
  it('asks for the vehicle first when none is registered', async () => {
    const handlers = await renderOverview({ vehicle: null });

    await userEvent.setup().press(await screen.findByRole('button', { name: 'Ir para Ajustes' }));

    expect(handlers.onSetupVehicle).toHaveBeenCalled();
  });

  it('invites the first expense when there is none', async () => {
    const handlers = await renderOverview({});

    await userEvent.setup().press(await screen.findByRole('button', { name: 'Registrar gasto' }));

    expect(handlers.onAdd).toHaveBeenCalled();
  });

  it('lists expenses newest first and opens the one pressed', async () => {
    const handlers = await renderOverview({ expenses: [insurance, tires] });

    const items = await screen.findAllByRole('button', { name: /R\$/ });
    expect(items).toHaveLength(2);
    expect(within(items[0]!).getByText('Pneus')).toBeOnTheScreen();
    expect(within(items[1]!).getByText('Seguro')).toBeOnTheScreen();
    expect(within(items[1]!).getByText('Seguro anual')).toBeOnTheScreen();
    expect(within(items[1]!).getByText(/R\$\s2\.500,00/)).toBeOnTheScreen();

    await userEvent.setup().press(items[1]!);

    expect(handlers.onSelect).toHaveBeenCalledWith('e1');
  });
});
