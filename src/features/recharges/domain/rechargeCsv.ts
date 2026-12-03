import { formatDate } from '@/shared/lib/format';
import { formatDecimalInput, formatMoneyInput } from '@/shared/lib/forms/numberInput';

import type { ChargeLocation, Recharge } from './recharge';
import { sortNewestFirst } from './rechargeForm';

export type RechargeCsvHeaders = {
  date: string;
  location: string;
  energy: string;
  cost: string;
  pricePerKwh: string;
  odometer: string;
  startPercent: string;
  endPercent: string;
};

/** Spreadsheet rows, oldest first, with numbers written as Brazilian spreadsheets read them. */
export function rechargesToCsvRows(
  recharges: readonly Recharge[],
  labels: { headers: RechargeCsvHeaders; locationLabel: (location: ChargeLocation) => string },
): string[][] {
  const { headers, locationLabel } = labels;
  const rows = [...sortNewestFirst(recharges)]
    .reverse()
    .map((recharge) => [
      formatDate(recharge.date),
      locationLabel(recharge.location),
      formatDecimalInput(recharge.energyKwh),
      formatMoneyInput(recharge.costCents),
      formatMoneyInput(Math.round(recharge.costCents / recharge.energyKwh)),
      String(recharge.odometerKm),
      recharge.startPercent?.toString() ?? '',
      recharge.endPercent?.toString() ?? '',
    ]);
  return [
    [
      headers.date,
      headers.location,
      headers.energy,
      headers.cost,
      headers.pricePerKwh,
      headers.odometer,
      headers.startPercent,
      headers.endPercent,
    ],
    ...rows,
  ];
}
