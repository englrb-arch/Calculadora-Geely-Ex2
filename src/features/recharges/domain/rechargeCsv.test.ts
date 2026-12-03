import type { Recharge } from './recharge';
import { rechargesToCsvRows, type RechargeCsvHeaders } from './rechargeCsv';

const headers: RechargeCsvHeaders = {
  date: 'Data',
  location: 'Local',
  energy: 'Energia (kWh)',
  cost: 'Valor (R$)',
  pricePerKwh: 'Preço por kWh (R$)',
  odometer: 'Odômetro (km)',
  startPercent: 'Bateria antes (%)',
  endPercent: 'Bateria depois (%)',
};
const locationLabel = (location: string) =>
  ({ home: 'Casa', free: 'Grátis' })[location] ?? location;

const recharges: Recharge[] = [
  {
    id: 'r2',
    vehicleId: 'v1',
    date: '2026-12-02',
    location: 'free',
    energyKwh: 12.5,
    costCents: 0,
    odometerKm: 16450,
  },
  {
    id: 'r1',
    vehicleId: 'v1',
    date: '2026-11-20',
    location: 'home',
    energyKwh: 30.5,
    costCents: 2745,
    odometerKm: 15200,
    startPercent: 20,
    endPercent: 90,
  },
];

describe('rechargesToCsvRows', () => {
  it('writes a header and one row per recharge, oldest first, in Brazilian number format', () => {
    expect(rechargesToCsvRows(recharges, { headers, locationLabel })).toEqual([
      [
        'Data',
        'Local',
        'Energia (kWh)',
        'Valor (R$)',
        'Preço por kWh (R$)',
        'Odômetro (km)',
        'Bateria antes (%)',
        'Bateria depois (%)',
      ],
      ['20/11/2026', 'Casa', '30,5', '27,45', '0,90', '15200', '20', '90'],
      ['02/12/2026', 'Grátis', '12,5', '0,00', '0,00', '16450', '', ''],
    ]);
  });
});
