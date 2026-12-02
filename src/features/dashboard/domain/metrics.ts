// Only the fields the calculations need, so the dashboard doesn't depend on other features' models.
export type RechargeEntry = {
  date: string;
  odometerKm: number;
  energyKwh: number;
  costCents: number;
};

export type ExpenseEntry = {
  date: string;
  amountCents: number;
};

export type MetricsInput = {
  initialOdometerKm: number;
  recharges: readonly RechargeEntry[];
  expenses: readonly ExpenseEntry[];
};

export type Totals = {
  distanceKm: number;
  energyKwh: number;
  energyCostCents: number;
  otherExpensesCents: number;
  totalCostCents: number;
};

export type Summary = Totals & {
  /** null when no distance was driven yet. */
  consumptionKwhPer100Km: number | null;
  energyCostPerKmCents: number | null;
  totalCostPerKmCents: number | null;
};

export type MonthlyTotals = Totals & {
  /** YYYY-MM */
  month: string;
};

type Segment = RechargeEntry & { distanceKm: number };

/**
 * Pairs each recharge with the distance driven since the previous reading. This follows the
 * "fill-to-fill" method: the energy put in at a recharge replaces what was used since the last one.
 * It is exact when the battery returns to the same level and averages out over many recharges.
 */
function toSegments(initialOdometerKm: number, recharges: readonly RechargeEntry[]): Segment[] {
  const sorted = [...recharges].sort(
    (a, b) => a.date.localeCompare(b.date) || a.odometerKm - b.odometerKm,
  );

  let previousKm = initialOdometerKm;
  return sorted.map((recharge) => {
    // A backwards reading is a data-entry error; it must not produce negative distance.
    const distanceKm = Math.max(0, recharge.odometerKm - previousKm);
    previousKm = Math.max(previousKm, recharge.odometerKm);
    return { ...recharge, distanceKm };
  });
}

function emptyTotals(): Totals {
  return {
    distanceKm: 0,
    energyKwh: 0,
    energyCostCents: 0,
    otherExpensesCents: 0,
    totalCostCents: 0,
  };
}

function addSegment(totals: Totals, segment: Segment): void {
  totals.distanceKm += segment.distanceKm;
  totals.energyKwh += segment.energyKwh;
  totals.energyCostCents += segment.costCents;
  totals.totalCostCents += segment.costCents;
}

function addExpense(totals: Totals, expense: ExpenseEntry): void {
  totals.otherExpensesCents += expense.amountCents;
  totals.totalCostCents += expense.amountCents;
}

function perKm(value: number, distanceKm: number): number | null {
  return distanceKm > 0 ? value / distanceKm : null;
}

export function computeSummary({ initialOdometerKm, recharges, expenses }: MetricsInput): Summary {
  const totals = emptyTotals();
  toSegments(initialOdometerKm, recharges).forEach((segment) => addSegment(totals, segment));
  expenses.forEach((expense) => addExpense(totals, expense));

  return {
    ...totals,
    consumptionKwhPer100Km: perKm(totals.energyKwh * 100, totals.distanceKm),
    energyCostPerKmCents: perKm(totals.energyCostCents, totals.distanceKm),
    totalCostPerKmCents: perKm(totals.totalCostCents, totals.distanceKm),
  };
}

export function computeMonthlyBreakdown({
  initialOdometerKm,
  recharges,
  expenses,
}: MetricsInput): MonthlyTotals[] {
  const byMonth = new Map<string, Totals>();
  const totalsFor = (date: string): Totals => {
    const month = date.slice(0, 7);
    const existing = byMonth.get(month);
    if (existing) return existing;
    const created = emptyTotals();
    byMonth.set(month, created);
    return created;
  };

  toSegments(initialOdometerKm, recharges).forEach((segment) =>
    addSegment(totalsFor(segment.date), segment),
  );
  expenses.forEach((expense) => addExpense(totalsFor(expense.date), expense));

  return [...byMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, totals]) => ({ month, ...totals }));
}
