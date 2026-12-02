import { z } from 'zod';

export const vehicleSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(60),
  batteryCapacityKwh: z.number().positive().max(300),
  /** Odometer when tracking started; distance is measured from here. */
  initialOdometerKm: z.number().int().nonnegative(),
});

export type Vehicle = z.infer<typeof vehicleSchema>;
