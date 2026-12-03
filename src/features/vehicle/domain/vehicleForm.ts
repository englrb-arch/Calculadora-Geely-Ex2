import { z } from 'zod';

import { decimalField, integerField, requiredText } from '@/shared/lib/forms/fields';
import { formatDecimalInput } from '@/shared/lib/forms/numberInput';

import { vehicleSchema, type Vehicle } from './vehicle';

export const vehicleNameMaxLength = 60;

export const vehicleFormSchema = z.object({
  name: requiredText.pipe(z.string().max(vehicleNameMaxLength, { error: 'validation.tooLong' })),
  batteryCapacityKwh: decimalField({ max: 300 }),
  initialOdometerKm: integerField(),
});

/** What the inputs hold (text). */
export type VehicleFormInput = z.input<typeof vehicleFormSchema>;
/** What a valid form produces (numbers). */
export type VehicleFormValues = z.output<typeof vehicleFormSchema>;

export function toVehicleFormInput(vehicle: Vehicle | null): VehicleFormInput {
  return {
    name: vehicle?.name ?? '',
    batteryCapacityKwh: vehicle ? formatDecimalInput(vehicle.batteryCapacityKwh) : '',
    initialOdometerKm: vehicle ? String(vehicle.initialOdometerKm) : '',
  };
}

export function toVehicle(values: VehicleFormValues, id: string): Vehicle {
  return vehicleSchema.parse({ id, ...values });
}
