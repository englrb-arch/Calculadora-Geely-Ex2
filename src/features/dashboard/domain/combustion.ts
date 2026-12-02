import { z } from 'zod';

export const combustionReferenceSchema = z.object({
  fuelPriceCentsPerLiter: z.number().int().positive(),
  kmPerLiter: z.number().positive().max(100),
});

export type CombustionReference = z.infer<typeof combustionReferenceSchema>;

export type CombustionComparison = {
  combustionCostCents: number;
  combustionCostPerKmCents: number;
  /** Positive when the electric car was cheaper. */
  savingsCents: number;
};

export function compareWithCombustion({
  distanceKm,
  electricCostCents,
  reference,
}: {
  distanceKm: number;
  electricCostCents: number;
  reference: CombustionReference;
}): CombustionComparison {
  const combustionCostPerKmCents = reference.fuelPriceCentsPerLiter / reference.kmPerLiter;
  const combustionCostCents = Math.round(
    (distanceKm * reference.fuelPriceCentsPerLiter) / reference.kmPerLiter,
  );

  return {
    combustionCostCents,
    combustionCostPerKmCents,
    savingsCents: combustionCostCents - electricCostCents,
  };
}
