import { combustionReferenceSchema, compareWithCombustion } from './combustion';

describe('compareWithCombustion', () => {
  it('estimates what the same distance would cost in a combustion car', () => {
    const comparison = compareWithCombustion({
      distanceKm: 500,
      electricCostCents: 5400,
      reference: { fuelPriceCentsPerLiter: 629, kmPerLiter: 10 },
    });

    expect(comparison).toEqual({
      combustionCostCents: 31450,
      combustionCostPerKmCents: 62.9,
      savingsCents: 26050,
    });
  });

  it('reports negative savings when the electric car cost more', () => {
    const comparison = compareWithCombustion({
      distanceKm: 100,
      electricCostCents: 9000,
      reference: { fuelPriceCentsPerLiter: 600, kmPerLiter: 12 },
    });

    expect(comparison.combustionCostCents).toBe(5000);
    expect(comparison.savingsCents).toBe(-4000);
  });

  it('rounds the combustion cost to whole cents', () => {
    const comparison = compareWithCombustion({
      distanceKm: 10,
      electricCostCents: 0,
      reference: { fuelPriceCentsPerLiter: 599, kmPerLiter: 11 },
    });

    expect(comparison.combustionCostCents).toBe(545);
  });
});

describe('combustionReferenceSchema', () => {
  it('requires a positive fuel price in whole cents and a positive efficiency', () => {
    expect(
      combustionReferenceSchema.safeParse({ fuelPriceCentsPerLiter: 629, kmPerLiter: 10.5 })
        .success,
    ).toBe(true);
    expect(
      combustionReferenceSchema.safeParse({ fuelPriceCentsPerLiter: 0, kmPerLiter: 10 }).success,
    ).toBe(false);
    expect(
      combustionReferenceSchema.safeParse({ fuelPriceCentsPerLiter: 629.5, kmPerLiter: 10 })
        .success,
    ).toBe(false);
    expect(
      combustionReferenceSchema.safeParse({ fuelPriceCentsPerLiter: 629, kmPerLiter: 0 }).success,
    ).toBe(false);
  });
});
