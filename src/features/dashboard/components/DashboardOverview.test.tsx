import { render, screen, userEvent } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import {
  createExpenseRepository,
  ExpenseRepositoryProvider,
  type Expense,
} from '@/features/expenses';
import {
  createRechargeRepository,
  RechargeRepositoryProvider,
  type Recharge,
} from '@/features/recharges';
import {
  createVehicleRepository,
  VehicleRepositoryProvider,
  type Vehicle,
} from '@/features/vehicle';
import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { CombustionReference } from '../domain/combustion';
import {
  CombustionReferenceRepositoryProvider,
  createCombustionReferenceRepository,
} from '../services/combustionReferenceRepository';
import { DashboardOverview } from './DashboardOverview';

const vehicle: Vehicle = {
  id: 'v1',
  name: 'Geely EX2',
  batteryCapacityKwh: 39.4,
  initialOdometerKm: 1000,
};
const recharges: Recharge[] = [
  {
    id: 'r1',
    vehicleId: 'v1',
    date: '2026-11-10',
    location: 'home',
    energyKwh: 24,
    costCents: 2160,
    odometerKm: 1200,
  },
  {
    id: 'r2',
    vehicleId: 'v1',
    date: '2026-12-02',
    location: 'public',
    energyKwh: 36,
    costCents: 3240,
    odometerKm: 1500,
  },
];
const expenses: Expense[] = [
  { id: 'e1', vehicleId: 'v1', date: '2026-12-01', category: 'maintenance', amountCents: 5000 },
];

async function renderDashboard({
  withVehicle = true,
  withRecharges = true,
  reference = null,
}: {
  withVehicle?: boolean;
  withRecharges?: boolean;
  reference?: CombustionReference | null;
} = {}) {
  const storage = createMemoryKeyValueStorage();
  const repositories = {
    vehicle: createVehicleRepository(storage),
    recharges: createRechargeRepository(storage),
    expenses: createExpenseRepository(storage),
    reference: createCombustionReferenceRepository(storage),
  };
  if (withVehicle) await repositories.vehicle.save(vehicle);
  if (withRecharges) for (const item of recharges) await repositories.recharges.save(item);
  for (const item of expenses) await repositories.expenses.save(item);
  if (reference) await repositories.reference.save(reference);

  const wrapper = createQueryTestWrapper((children: ReactNode) => (
    <VehicleRepositoryProvider value={repositories.vehicle}>
      <RechargeRepositoryProvider value={repositories.recharges}>
        <ExpenseRepositoryProvider value={repositories.expenses}>
          <CombustionReferenceRepositoryProvider value={repositories.reference}>
            {children}
          </CombustionReferenceRepositoryProvider>
        </ExpenseRepositoryProvider>
      </RechargeRepositoryProvider>
    </VehicleRepositoryProvider>
  ));
  const handlers = {
    onAddRecharge: jest.fn(),
    onSetupVehicle: jest.fn(),
    onOpenSettings: jest.fn(),
  };
  await render(<DashboardOverview {...handlers} />, { wrapper });
  return handlers;
}

// Intl separates "R$" from the amount with a non-breaking space.
const money = (text: string) => new RegExp(text.replace('$', '\\$').replace(' ', '\\s'));

describe('DashboardOverview', () => {
  it('asks for the vehicle first when none is registered', async () => {
    const handlers = await renderDashboard({ withVehicle: false });

    await userEvent.setup().press(await screen.findByRole('button', { name: 'Ir para Ajustes' }));

    expect(handlers.onSetupVehicle).toHaveBeenCalled();
  });

  it('invites the first recharge when there is none', async () => {
    const handlers = await renderDashboard({ withRecharges: false });

    await userEvent.setup().press(await screen.findByRole('button', { name: 'Registrar recarga' }));

    expect(handlers.onAddRecharge).toHaveBeenCalled();
  });

  it('shows cost per km, consumption, distance and totals', async () => {
    await renderDashboard();

    // 500 km, 60 kWh, R$ 54,00 of energy and R$ 50,00 of other expenses.
    expect(await screen.findByLabelText(money('Custo total por km, R$ 0,21/km'))).toBeOnTheScreen();
    expect(screen.getByLabelText(money('Energia por km, R$ 0,11/km'))).toBeOnTheScreen();
    expect(screen.getByLabelText('Consumo médio, 12,0 kWh/100km')).toBeOnTheScreen();
    expect(screen.getByLabelText('Km rodados, 500 km')).toBeOnTheScreen();
    expect(screen.getByLabelText(money('Gasto total, R$ 104,00'))).toBeOnTheScreen();
  });

  it('breaks costs down by month', async () => {
    await renderDashboard();

    expect(
      await screen.findByLabelText(
        /dez\/2026: total R\$\s82,40, energia R\$\s32,40, outros gastos R\$\s50,00, 300 km/,
      ),
    ).toBeOnTheScreen();
    expect(screen.getByLabelText(/nov\/2026: total R\$\s21,60/)).toBeOnTheScreen();
  });

  it('offers to set up the combustion comparison', async () => {
    const handlers = await renderDashboard();

    await userEvent
      .setup()
      .press(await screen.findByRole('button', { name: 'Configurar comparação' }));

    expect(handlers.onOpenSettings).toHaveBeenCalled();
  });

  it('shows how much was saved compared with a combustion car', async () => {
    await renderDashboard({ reference: { fuelPriceCentsPerLiter: 629, kmPerLiter: 10 } });

    // 500 km at R$ 6,29/L and 10 km/L = R$ 314,50; energy cost R$ 54,00.
    expect(await screen.findByText(money('R$ 314,50'))).toBeOnTheScreen();
    expect(screen.getByText('Você economizou')).toBeOnTheScreen();
    expect(screen.getByText(money('R$ 260,50'))).toBeOnTheScreen();
  });
});
