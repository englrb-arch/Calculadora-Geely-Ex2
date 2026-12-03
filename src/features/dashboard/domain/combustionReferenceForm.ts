import { z } from 'zod';

import { decimalField, moneyField } from '@/shared/lib/forms/fields';
import { formatDecimalInput, formatMoneyInput } from '@/shared/lib/forms/numberInput';

import { combustionReferenceSchema, type CombustionReference } from './combustion';

export const combustionReferenceFormSchema = z
  .object({
    fuelPricePerLiter: moneyField(),
    kmPerLiter: decimalField({ max: 100 }),
  })
  .transform(({ fuelPricePerLiter, kmPerLiter }) =>
    combustionReferenceSchema.parse({ fuelPriceCentsPerLiter: fuelPricePerLiter, kmPerLiter }),
  );

export type CombustionReferenceFormInput = z.input<typeof combustionReferenceFormSchema>;

export function toCombustionReferenceFormInput(
  reference: CombustionReference | null,
): CombustionReferenceFormInput {
  return {
    fuelPricePerLiter: reference ? formatMoneyInput(reference.fuelPriceCentsPerLiter) : '',
    kmPerLiter: reference ? formatDecimalInput(reference.kmPerLiter) : '',
  };
}
