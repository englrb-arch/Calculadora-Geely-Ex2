import type { Recharge } from './recharge';
import {
  rechargeFormSchema,
  sortNewestFirst,
  toRecharge,
  toRechargeFormInput,
  type RechargeFormInput,
} from './rechargeForm';

const filled: RechargeFormInput = {
  date: '02/12/2026',
  location: 'home',
  energyKwh: '30,5',
  costMode: 'total',
  cost: '27,45',
  odometerKm: '15.200',
  startPercent: '',
  endPercent: '',
};

function messagesOf(input: RechargeFormInput) {
  const result = rechargeFormSchema.safeParse(input);
  return Object.fromEntries(
    (result.error?.issues ?? []).map((issue) => [issue.path[0], issue.message]),
  );
}

describe('rechargeFormSchema', () => {
  it('parses a recharge paid by total amount', () => {
    expect(rechargeFormSchema.parse(filled)).toEqual({
      date: '2026-12-02',
      location: 'home',
      energyKwh: 30.5,
      costCents: 2745,
      odometerKm: 15200,
      startPercent: undefined,
      endPercent: undefined,
    });
  });

  it('computes the total from a price per kWh', () => {
    const values = rechargeFormSchema.parse({ ...filled, costMode: 'perKwh', cost: '0,90' });
    expect(values.costCents).toBe(2745);
  });

  it('accepts a cost typed with the currency symbol', () => {
    expect(rechargeFormSchema.parse({ ...filled, cost: 'R$ 27,45' }).costCents).toBe(2745);
  });

  it('ignores the cost of a free recharge', () => {
    expect(rechargeFormSchema.parse({ ...filled, location: 'free', cost: '' }).costCents).toBe(0);
  });

  it('requires a valid cost for a paid recharge', () => {
    expect(messagesOf({ ...filled, cost: '' })).toEqual({ cost: 'validation.required' });
    expect(messagesOf({ ...filled, cost: 'caro' })).toEqual({ cost: 'validation.invalidNumber' });
  });

  it('accepts optional battery percentages', () => {
    const values = rechargeFormSchema.parse({ ...filled, startPercent: '20', endPercent: '90' });
    expect(values).toMatchObject({ startPercent: 20, endPercent: 90 });
  });

  it('rejects an end percentage that is not above the start, and a bad cost, together', () => {
    expect(messagesOf({ ...filled, cost: '', startPercent: '80', endPercent: '50' })).toEqual({
      cost: 'validation.required',
      endPercent: 'validation.endNotAboveStart',
    });
  });

  it('rejects an impossible date and a percentage above 100', () => {
    expect(messagesOf({ ...filled, date: '31/02/2026', endPercent: '120' })).toEqual({
      date: 'validation.invalidDate',
      endPercent: 'validation.invalidPercent',
    });
  });
});

const recharge: Recharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-12-02',
  location: 'public',
  energyKwh: 30.5,
  costCents: 7290,
  odometerKm: 15200,
  startPercent: 20,
};

describe('toRechargeFormInput', () => {
  it('starts a new recharge today, at home, by total amount', () => {
    expect(toRechargeFormInput(null, '2026-12-03')).toEqual({
      date: '03/12/2026',
      location: 'home',
      energyKwh: '',
      costMode: 'total',
      cost: '',
      odometerKm: '',
      startPercent: '',
      endPercent: '',
    });
  });

  it('fills the form with an existing recharge', () => {
    expect(toRechargeFormInput(recharge, '2026-12-03')).toEqual({
      date: '02/12/2026',
      location: 'public',
      energyKwh: '30,5',
      costMode: 'total',
      cost: '72,90',
      odometerKm: '15200',
      startPercent: '20',
      endPercent: '',
    });
  });

  it('leaves the cost empty for a free recharge', () => {
    const input = toRechargeFormInput(
      { ...recharge, location: 'free', costCents: 0 },
      '2026-12-03',
    );
    expect(input.cost).toBe('');
  });
});

describe('toRecharge', () => {
  it('round-trips an existing recharge through the form', () => {
    const values = rechargeFormSchema.parse(toRechargeFormInput(recharge, '2026-12-03'));
    expect(toRecharge(values, { id: 'r1', vehicleId: 'v1' })).toEqual(recharge);
  });
});

describe('sortNewestFirst', () => {
  it('orders by date, then by odometer, newest first', () => {
    const sorted = sortNewestFirst([
      { id: 'a', date: '2026-01-10', odometerKm: 100 },
      { id: 'b', date: '2026-02-01', odometerKm: 300 },
      { id: 'c', date: '2026-01-10', odometerKm: 200 },
    ]);
    expect(sorted.map((item) => item.id)).toEqual(['b', 'c', 'a']);
  });
});
