import { costCentsFromUnitPrice, rechargeSchema } from './recharge';

const validRecharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-12-02',
  location: 'home',
  energyKwh: 30.5,
  costCents: 2745,
  odometerKm: 15200,
};

describe('rechargeSchema', () => {
  it('accepts a valid recharge without battery percentages', () => {
    expect(rechargeSchema.parse(validRecharge)).toEqual(validRecharge);
  });

  it('accepts battery percentages when the end is above the start', () => {
    const result = rechargeSchema.safeParse({ ...validRecharge, startPercent: 20, endPercent: 90 });
    expect(result.success).toBe(true);
  });

  it('rejects an impossible calendar date', () => {
    expect(rechargeSchema.safeParse({ ...validRecharge, date: '2026-02-30' }).success).toBe(false);
  });

  it('rejects zero energy', () => {
    expect(rechargeSchema.safeParse({ ...validRecharge, energyKwh: 0 }).success).toBe(false);
  });

  it.each([-1, 10.5])('rejects a cost of %p cents', (costCents) => {
    expect(rechargeSchema.safeParse({ ...validRecharge, costCents }).success).toBe(false);
  });

  it('requires a free recharge to cost nothing', () => {
    expect(rechargeSchema.safeParse({ ...validRecharge, location: 'free' }).success).toBe(false);
    expect(
      rechargeSchema.safeParse({ ...validRecharge, location: 'free', costCents: 0 }).success,
    ).toBe(true);
  });

  it('rejects an end percentage that is not above the start', () => {
    const result = rechargeSchema.safeParse({ ...validRecharge, startPercent: 80, endPercent: 80 });
    expect(result.success).toBe(false);
  });

  it('rejects percentages outside 0-100', () => {
    expect(rechargeSchema.safeParse({ ...validRecharge, endPercent: 101 }).success).toBe(false);
    expect(rechargeSchema.safeParse({ ...validRecharge, startPercent: -1 }).success).toBe(false);
  });
});

describe('costCentsFromUnitPrice', () => {
  it('multiplies the price per kWh by the energy, rounding to the nearest cent', () => {
    expect(costCentsFromUnitPrice(90, 10.5)).toBe(945);
    expect(costCentsFromUnitPrice(89.35, 12.3)).toBe(1099);
  });
});
