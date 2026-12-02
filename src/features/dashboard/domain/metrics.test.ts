import { computeMonthlyBreakdown, computeSummary } from './metrics';

const initialOdometerKm = 1000;

describe('computeSummary', () => {
  it('returns zeros and no per-km figures when there is no data', () => {
    expect(computeSummary({ initialOdometerKm, recharges: [], expenses: [] })).toEqual({
      distanceKm: 0,
      energyKwh: 0,
      energyCostCents: 0,
      otherExpensesCents: 0,
      totalCostCents: 0,
      consumptionKwhPer100Km: null,
      energyCostPerKmCents: null,
      totalCostPerKmCents: null,
    });
  });

  it('computes distance, consumption and cost per km from recharges and expenses', () => {
    const summary = computeSummary({
      initialOdometerKm,
      // Given out of order on purpose: the calculation must not depend on input order.
      recharges: [
        { date: '2026-01-20', odometerKm: 1500, energyKwh: 36, costCents: 3240 },
        { date: '2026-01-10', odometerKm: 1200, energyKwh: 24, costCents: 2160 },
      ],
      expenses: [{ date: '2026-01-15', amountCents: 5000 }],
    });

    expect(summary).toEqual({
      distanceKm: 500,
      energyKwh: 60,
      energyCostCents: 5400,
      otherExpensesCents: 5000,
      totalCostCents: 10400,
      consumptionKwhPer100Km: 12,
      energyCostPerKmCents: 10.8,
      totalCostPerKmCents: 20.8,
    });
  });

  it('has no per-km figures when only expenses were recorded', () => {
    const summary = computeSummary({
      initialOdometerKm,
      recharges: [],
      expenses: [{ date: '2026-01-15', amountCents: 5000 }],
    });

    expect(summary.totalCostCents).toBe(5000);
    expect(summary.totalCostPerKmCents).toBeNull();
  });

  it('never counts negative distance from a backwards odometer reading', () => {
    const summary = computeSummary({
      initialOdometerKm,
      recharges: [
        { date: '2026-01-10', odometerKm: 1200, energyKwh: 10, costCents: 900 },
        { date: '2026-01-20', odometerKm: 1100, energyKwh: 10, costCents: 900 },
      ],
      expenses: [],
    });

    expect(summary.distanceKm).toBe(200);
  });
});

describe('computeMonthlyBreakdown', () => {
  it('groups figures by month in chronological order', () => {
    const months = computeMonthlyBreakdown({
      initialOdometerKm,
      recharges: [
        { date: '2026-02-05', odometerKm: 1500, energyKwh: 36, costCents: 3240 },
        { date: '2026-01-10', odometerKm: 1200, energyKwh: 24, costCents: 2160 },
        { date: '2026-01-25', odometerKm: 1300, energyKwh: 12, costCents: 0 },
      ],
      expenses: [
        { date: '2026-03-01', amountCents: 250000 },
        { date: '2026-01-15', amountCents: 5000 },
      ],
    });

    expect(months).toEqual([
      {
        month: '2026-01',
        distanceKm: 300,
        energyKwh: 36,
        energyCostCents: 2160,
        otherExpensesCents: 5000,
        totalCostCents: 7160,
      },
      {
        month: '2026-02',
        distanceKm: 200,
        energyKwh: 36,
        energyCostCents: 3240,
        otherExpensesCents: 0,
        totalCostCents: 3240,
      },
      {
        month: '2026-03',
        distanceKm: 0,
        energyKwh: 0,
        energyCostCents: 0,
        otherExpensesCents: 250000,
        totalCostCents: 250000,
      },
    ]);
  });

  it('returns no months when there is no data', () => {
    expect(computeMonthlyBreakdown({ initialOdometerKm, recharges: [], expenses: [] })).toEqual([]);
  });
});
