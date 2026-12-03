import { render, screen, userEvent } from '@testing-library/react-native';

import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Vehicle } from '../domain/vehicle';
import {
  createVehicleRepository,
  VehicleRepositoryProvider,
  type VehicleRepository,
} from '../services/vehicleRepository';
import { VehicleSettings } from './VehicleSettings';

jest.mock('@/shared/lib/id', () => ({ createId: () => 'new-id' }));

async function renderSettings(repository: VehicleRepository, maxInitialOdometerKm?: number) {
  const wrapper = createQueryTestWrapper((children) => (
    <VehicleRepositoryProvider value={repository}>{children}</VehicleRepositoryProvider>
  ));
  await render(<VehicleSettings maxInitialOdometerKm={maxInitialOdometerKm} />, { wrapper });
}

describe('VehicleSettings', () => {
  it('registers a new vehicle from Brazilian-formatted input', async () => {
    const repository = createVehicleRepository(createMemoryKeyValueStorage());
    await renderSettings(repository);
    const user = userEvent.setup();

    expect(await screen.findByText(/Cadastre seu carro/)).toBeOnTheScreen();
    await user.type(screen.getByLabelText('Nome'), 'Geely EX2');
    await user.type(screen.getByLabelText('Capacidade da bateria (kWh)'), '39,4');
    await user.type(screen.getByLabelText('Odômetro inicial (km)'), '15.200');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByText('Veículo salvo.')).toBeOnTheScreen();
    expect(await repository.get()).toEqual({
      id: 'new-id',
      name: 'Geely EX2',
      batteryCapacityKwh: 39.4,
      initialOdometerKm: 15200,
    });
  });

  it('shows what is wrong and saves nothing when the form is invalid', async () => {
    const repository = createVehicleRepository(createMemoryKeyValueStorage());
    await renderSettings(repository);
    const user = userEvent.setup();

    await user.type(await screen.findByLabelText('Capacidade da bateria (kWh)'), 'muito');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findAllByText('Campo obrigatório')).toHaveLength(2);
    expect(screen.getByText('Digite um número, ex.: 39,4')).toBeOnTheScreen();
    expect(await repository.get()).toBeNull();
  });

  it('shows the saved vehicle for editing', async () => {
    const vehicle: Vehicle = {
      id: 'v1',
      name: 'Geely EX2',
      batteryCapacityKwh: 39.4,
      initialOdometerKm: 15200,
    };
    const repository = createVehicleRepository(createMemoryKeyValueStorage());
    await repository.save(vehicle);
    await renderSettings(repository);

    expect(await screen.findByDisplayValue('39,4')).toBeOnTheScreen();
    expect(screen.getByDisplayValue('Geely EX2')).toBeOnTheScreen();
    expect(screen.queryByText(/Cadastre seu carro/)).not.toBeOnTheScreen();
  });

  it('refuses an initial odometer above an already recorded recharge', async () => {
    const vehicle: Vehicle = {
      id: 'v1',
      name: 'Geely EX2',
      batteryCapacityKwh: 39.4,
      initialOdometerKm: 15000,
    };
    const repository = createVehicleRepository(createMemoryKeyValueStorage());
    await repository.save(vehicle);
    await renderSettings(repository, 15200);
    const user = userEvent.setup();

    const odometer = await screen.findByLabelText('Odômetro inicial (km)');
    await user.clear(odometer);
    await user.type(odometer, '16000');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByText(/Já há recarga registrada com 15.200 km/)).toBeOnTheScreen();
    expect(await repository.get()).toEqual(vehicle);
  });

  it('offers a retry when the vehicle cannot be loaded', async () => {
    const repository: VehicleRepository = {
      get: () => Promise.reject(new Error('corrupted')),
      save: jest.fn(),
    };
    await renderSettings(repository);

    expect(await screen.findByRole('button', { name: 'Tentar novamente' })).toBeOnTheScreen();
  });
});
