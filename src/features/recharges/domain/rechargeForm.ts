import { z } from 'zod';

import { formatDate } from '@/shared/lib/format';
import {
  dateField,
  decimalField,
  integerField,
  optionalPercentField,
} from '@/shared/lib/forms/fields';
import {
  formatDecimalInput,
  formatMoneyInput,
  parseDecimalInput,
  parseMoneyInput,
} from '@/shared/lib/forms/numberInput';

import { chargeLocations, costCentsFromUnitPrice, rechargeSchema, type Recharge } from './recharge';

/** How the user informs the cost: the amount paid, or the price per kWh. */
export const costModes = ['total', 'perKwh'] as const;
export type CostMode = (typeof costModes)[number];

export const rechargeFormSchema = z
  .object({
    date: dateField(),
    location: z.enum(chargeLocations),
    energyKwh: decimalField({ max: 300 }),
    costMode: z.enum(costModes),
    cost: z.string(),
    odometerKm: integerField(),
    startPercent: optionalPercentField(),
    endPercent: optionalPercentField(),
  })
  .transform(({ cost, costMode, ...values }, ctx) => {
    let costCents = 0;
    let valid = true;

    if (values.location !== 'free') {
      if (costMode === 'total') {
        const total = parseMoneyInput(cost);
        if (total !== null) costCents = total;
        else valid = false;
      } else {
        // The price per kWh can have more than two decimals (e.g. R$ 0,8935), so it isn't rounded.
        const price = parseDecimalInput(cost.replace(/R\$/i, ''));
        if (price !== null) costCents = costCentsFromUnitPrice(price * 100, values.energyKwh);
        else valid = false;
      }
      if (!valid) {
        const message = cost.trim() === '' ? 'validation.required' : 'validation.invalidNumber';
        ctx.addIssue({ code: 'custom', path: ['cost'], message });
      }
    }

    const { startPercent, endPercent } = values;
    if (startPercent !== undefined && endPercent !== undefined && endPercent <= startPercent) {
      ctx.addIssue({
        code: 'custom',
        path: ['endPercent'],
        message: 'validation.endNotAboveStart',
      });
      valid = false;
    }

    return valid ? { ...values, costCents } : z.NEVER;
  });

/** What the inputs hold (text and choices). */
export type RechargeFormInput = z.input<typeof rechargeFormSchema>;
/** What a valid form produces. */
export type RechargeFormValues = z.output<typeof rechargeFormSchema>;

export function toRechargeFormInput(recharge: Recharge | null, today: string): RechargeFormInput {
  if (recharge === null) {
    return {
      date: formatDate(today),
      location: 'home',
      energyKwh: '',
      costMode: 'total',
      cost: '',
      odometerKm: '',
      startPercent: '',
      endPercent: '',
    };
  }
  return {
    date: formatDate(recharge.date),
    location: recharge.location,
    energyKwh: formatDecimalInput(recharge.energyKwh),
    costMode: 'total',
    cost: recharge.location === 'free' ? '' : formatMoneyInput(recharge.costCents),
    odometerKm: String(recharge.odometerKm),
    startPercent: recharge.startPercent?.toString() ?? '',
    endPercent: recharge.endPercent?.toString() ?? '',
  };
}

export function toRecharge(
  values: RechargeFormValues,
  ids: { id: string; vehicleId: string },
): Recharge {
  return rechargeSchema.parse({ ...ids, ...values });
}

/** Most recent first; same-day recharges ordered by the higher odometer reading. */
export function sortNewestFirst<T extends { date: string; odometerKm: number }>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date) || b.odometerKm - a.odometerKm);
}
