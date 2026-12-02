import { z } from 'zod';

export const chargeLocations = ['home', 'public', 'work', 'free'] as const;
export type ChargeLocation = (typeof chargeLocations)[number];

const percentSchema = z.number().int().min(0).max(100);

export const rechargeSchema = z
  .object({
    id: z.string().min(1),
    vehicleId: z.string().min(1),
    date: z.iso.date(),
    location: z.enum(chargeLocations),
    energyKwh: z.number().positive().max(300),
    costCents: z.number().int().nonnegative(),
    odometerKm: z.number().int().nonnegative(),
    startPercent: percentSchema.optional(),
    endPercent: percentSchema.optional(),
  })
  .refine((recharge) => recharge.location !== 'free' || recharge.costCents === 0, {
    path: ['costCents'],
    message: 'A free recharge must cost nothing',
  })
  .refine(
    ({ startPercent, endPercent }) =>
      startPercent === undefined || endPercent === undefined || endPercent > startPercent,
    { path: ['endPercent'], message: 'End percentage must be above the start' },
  );

export type Recharge = z.infer<typeof rechargeSchema>;

/** Total cost of a recharge when only the price per kWh is known. */
export function costCentsFromUnitPrice(priceCentsPerKwh: number, energyKwh: number): number {
  return Math.round(priceCentsPerKwh * energyKwh);
}
