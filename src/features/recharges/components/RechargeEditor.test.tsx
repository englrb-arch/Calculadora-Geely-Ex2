import { render, screen, userEvent } from '@testing-library/react-native';

import type { Recharge } from '../domain/recharge';
import { RechargeEditor } from './RechargeEditor';
import { setupRecharges } from './testUtils';

jest.mock('@/shared/lib/id', () => ({ createId: () => 'new-id' }));

const existing: Recharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-11-20',
  location: 'home',
  energyKwh: 30,
  costCents: 2700,
  odometerKm: 15200,
};

async function renderEditor(
  options: Parameters<typeof setupRecharges>[0] & { rechargeId?: string } = {},
) {
  const { wrapper, rechargeRepository } = await setupRecharges(options);
  const onDone = jest.fn();
  await render(<RechargeEditor rechargeId={options.rechargeId} onDone={onDone} />, { wrapper });
  await screen.findByLabelText('Data');
  return { onDone, rechargeRepository, user: userEvent.setup() };
}

describe('RechargeEditor', () => {
  it('records a new recharge paid by total amount', async () => {
    const { onDone, rechargeRepository, user } = await renderEditor();

    await user.clear(screen.getByLabelText('Data'));
    await user.type(screen.getByLabelText('Data'), '02122026');
    await user.type(screen.getByLabelText('Energia (kWh)'), '30,5');
    await user.type(screen.getByLabelText('Valor pago (R$)'), '27,45');
    await user.type(screen.getByLabelText('Odômetro (km)'), '15.300');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await rechargeRepository.list()).toEqual([
      {
        id: 'new-id',
        vehicleId: 'v1',
        date: '2026-12-02',
        location: 'home',
        energyKwh: 30.5,
        costCents: 2745,
        odometerKm: 15300,
      },
    ]);
    expect(onDone).toHaveBeenCalled();
  });

  it('computes the cost from the price per kWh', async () => {
    const { rechargeRepository, user } = await renderEditor();

    await user.type(screen.getByLabelText('Energia (kWh)'), '20');
    await user.press(screen.getByRole('radio', { name: 'Preço por kWh' }));
    await user.type(screen.getByLabelText('Preço por kWh (R$)'), '2,39');
    await user.type(screen.getByLabelText('Odômetro (km)'), '15300');
    await user.press(screen.getByRole('radio', { name: 'Posto' }));
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    const [saved] = await rechargeRepository.list();
    expect(saved).toMatchObject({ location: 'public', costCents: 4780 });
  });

  it('hides the cost for a free recharge and saves it as zero', async () => {
    const { rechargeRepository, user } = await renderEditor();

    await user.press(screen.getByRole('radio', { name: 'Grátis' }));
    expect(screen.queryByLabelText('Valor pago (R$)')).not.toBeOnTheScreen();
    await user.type(screen.getByLabelText('Energia (kWh)'), '10');
    await user.type(screen.getByLabelText('Odômetro (km)'), '15300');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    const [saved] = await rechargeRepository.list();
    expect(saved).toMatchObject({ location: 'free', costCents: 0 });
  });

  it('refuses an odometer below an earlier recharge, explaining the limit', async () => {
    const { onDone, rechargeRepository, user } = await renderEditor({ recharges: [existing] });

    await user.clear(screen.getByLabelText('Data'));
    await user.type(screen.getByLabelText('Data'), '01122026');
    await user.type(screen.getByLabelText('Energia (kWh)'), '10');
    await user.type(screen.getByLabelText('Valor pago (R$)'), '9');
    await user.type(screen.getByLabelText('Odômetro (km)'), '15100');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(
      await screen.findByText('Uma recarga anterior já registrou 15.200 km.'),
    ).toBeOnTheScreen();
    expect(await rechargeRepository.list()).toEqual([existing]);
    expect(onDone).not.toHaveBeenCalled();
  });

  it('edits an existing recharge, keeping its id', async () => {
    const { rechargeRepository, user } = await renderEditor({
      recharges: [existing],
      rechargeId: 'r1',
    });

    expect(screen.getByDisplayValue('27,00')).toBeOnTheScreen();
    await user.clear(screen.getByLabelText('Valor pago (R$)'));
    await user.type(screen.getByLabelText('Valor pago (R$)'), '30');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await rechargeRepository.list()).toEqual([{ ...existing, costCents: 3000 }]);
  });

  it('deletes a recharge only after confirmation', async () => {
    const { onDone, rechargeRepository, user } = await renderEditor({
      recharges: [existing],
      rechargeId: 'r1',
    });

    await user.press(screen.getByRole('button', { name: 'Excluir recarga' }));
    expect(await rechargeRepository.list()).toHaveLength(1);
    await user.press(screen.getByRole('button', { name: 'Confirmar exclusão' }));

    expect(await rechargeRepository.list()).toEqual([]);
    expect(onDone).toHaveBeenCalled();
  });

  it('says so when the recharge no longer exists', async () => {
    const { wrapper } = await setupRecharges();
    await render(<RechargeEditor rechargeId="missing" onDone={jest.fn()} />, { wrapper });

    expect(await screen.findByText('Esta recarga não existe mais.')).toBeOnTheScreen();
  });
});
