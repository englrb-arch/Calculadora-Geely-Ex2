import { render, screen, userEvent, waitFor } from '@testing-library/react-native';

import { saveTextFile } from '@/shared/lib/fileExport/saveTextFile';

import type { Recharge } from '../domain/recharge';
import { ExportRechargesButton } from './ExportRechargesButton';
import { setupRecharges } from './testUtils';

jest.mock('@/shared/lib/fileExport/saveTextFile', () => ({ saveTextFile: jest.fn() }));
jest.mock('@/shared/lib/forms/dateInput', () => ({ todayIsoDate: () => '2026-12-03' }));

const recharge: Recharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-11-20',
  location: 'home',
  energyKwh: 30.5,
  costCents: 2745,
  odometerKm: 15200,
};

describe('ExportRechargesButton', () => {
  it('saves the recharges as a dated CSV that Excel reads as UTF-8', async () => {
    const { wrapper } = await setupRecharges({ recharges: [recharge] });
    await render(<ExportRechargesButton />, { wrapper });

    const button = await screen.findByRole('button', { name: 'Exportar recargas (CSV)' });
    // Disabled until the recharges have loaded.
    await waitFor(() => expect(button).toBeEnabled());
    await userEvent.setup().press(button);

    expect(saveTextFile).toHaveBeenCalledWith({
      fileName: 'recargas-2026-12-03.csv',
      mimeType: 'text/csv',
      content:
        '\uFEFFData;Local;Energia (kWh);Valor (R$);Preço por kWh (R$);Odômetro (km);' +
        'Bateria antes (%);Bateria depois (%)\r\n20/11/2026;Casa;30,5;27,45;0,90;15200;;',
    });
  });

  it('is disabled when there is nothing to export', async () => {
    const { wrapper } = await setupRecharges();
    await render(<ExportRechargesButton />, { wrapper });

    expect(await screen.findByRole('button', { name: 'Exportar recargas (CSV)' })).toBeDisabled();
  });
});
