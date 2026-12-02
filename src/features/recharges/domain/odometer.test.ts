import { validateOdometerReading } from './odometer';

const initialOdometerKm = 1000;
const existing = [
  { id: 'a', date: '2026-01-10', odometerKm: 1200 },
  { id: 'b', date: '2026-01-20', odometerKm: 1500 },
];

describe('validateOdometerReading', () => {
  it('accepts a reading between the previous and next ones', () => {
    const reading = { date: '2026-01-15', odometerKm: 1300 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toBeNull();
  });

  it('rejects a reading below the initial odometer', () => {
    const reading = { date: '2026-01-05', odometerKm: 900 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toEqual({
      code: 'belowInitial',
      limitKm: 1000,
    });
  });

  it('rejects a reading below an earlier one', () => {
    const reading = { date: '2026-01-15', odometerKm: 1100 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toEqual({
      code: 'belowPrevious',
      limitKm: 1200,
    });
  });

  it('rejects a reading above a later one', () => {
    const reading = { date: '2026-01-15', odometerKm: 1600 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toEqual({
      code: 'aboveNext',
      limitKm: 1500,
    });
  });

  it('does not constrain readings taken on the same day', () => {
    const reading = { date: '2026-01-20', odometerKm: 1450 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toBeNull();
  });

  it('ignores the reading being edited', () => {
    const reading = { id: 'b', date: '2026-01-20', odometerKm: 1800 };
    expect(validateOdometerReading(reading, existing, initialOdometerKm)).toBeNull();
  });
});
